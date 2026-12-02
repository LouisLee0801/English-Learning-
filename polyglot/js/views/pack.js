// 句子包：對話續航包、真人口語、產業詞彙（分組瀏覽、播放、收藏、隨機練習）
import { esc, shuffle, toast } from '../util.js';
import { INDUSTRY, TOOLKIT } from '../course.js';
import { getState, settings } from '../store.js';
import { toggleNotebook } from '../plan.js';
import { speak } from '../speech.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';
import { mountDrill } from '../components/drill.js';
import { tl } from '../components/dialogue.js';

const PACKS = {
  survival: () => TOOLKIT?.survival,
  casual: () => TOOLKIT?.casual,
  industry: () => INDUSTRY,
};

export function packItems(name) {
  const pack = PACKS[name]?.();
  if (!pack) return [];
  return pack.groups.flatMap((g, gi) =>
    g.items.map(([text, zh, note], ii) => ({ id: `${name}-${gi}-${ii}`, text, zh, note, group: g.title, lessonId: `pack:${name}`, phrase: true })),
  );
}

export function renderPack(root, [name = 'survival']) {
  const pack = PACKS[name]?.();
  if (!pack) {
    root.innerHTML = '<div class="card empty">這個句子包還在準備中。<a href="#/gym">回練功房</a></div>';
    return;
  }
  const items = packItems(name);
  const saved = (id) => !!getState().notebook[id];
  const you = { gender: settings().youGender };

  function list() {
    root.innerHTML = `
      <nav class="crumbs"><a href="#/gym">練功房</a> / ${esc(pack.title)}</nav>
      <h1 class="page-title">${L.flag} ${esc(pack.title)} <small>${items.length} 句</small></h1>
      <p class="lede">${esc(pack.desc)}</p>
      <div class="btn-row"><button class="btn primary" data-drill="all">隨機練 15 句（看中文說${L.zh}）</button></div>
      ${pack.groups
        .map(
          (g, gi) => `
        <section>
          <h2 class="section-title">${esc(g.title)} <small>${g.items.length} 句</small> <button class="btn small ghost" data-drill="${gi}">練這組</button></h2>
          <div class="phrase-grid">
            ${g.items
              .map((p, ii) => {
                const id = `${name}-${gi}-${ii}`;
                return `
              <div class="phrase card">
                <div class="phrase-head">
                  <div class="en">${tl(p[0])}</div>
                  <div class="tools"><button class="icon-btn" data-play="${id}" title="播放">${icon.play}</button><button class="icon-btn star ${saved(id) ? 'on' : ''}" data-star="${id}" title="收藏到單字本">${saved(id) ? icon.starFill : icon.star}</button></div>
                </div>
                <div class="zh">${esc(p[1])}</div>
                ${p[2] ? `<div class="note">${esc(p[2])}</div>` : ''}
              </div>`;
              })
              .join('')}
          </div>
        </section>`,
        )
        .join('')}`;
  }

  function drill(which) {
    const pool = which === 'all' ? shuffle(items).slice(0, 15) : items.filter((it) => it.id.startsWith(`${name}-${which}-`));
    root.innerHTML = `
      <nav class="crumbs"><a href="#/gym">練功房</a> / <a href="#/pack/${name}">${esc(pack.title)}</a> / 練習</nav>
      <h1 class="page-title">${esc(pack.title)} <small>${pool.length} 題</small></h1>
      <div class="drill-host"></div>`;
    mountDrill(root.querySelector('.drill-host'), {
      items: pool,
      onDone: (sum) => {
        root.querySelector('.drill-host').innerHTML = `
          <div class="card celebrate"><div class="big-emoji">💪</div><h2>練習完成</h2>
          <p>一次答對 <b>${sum.good}</b> / ${sum.total} 題</p>
          <div class="btn-row center"><a class="btn primary" href="#/pack/${name}">回句子包</a><a class="btn" href="#/gym">回練功房</a></div></div>`;
      },
    });
  }

  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.drill != null) drill(b.dataset.drill);
    else if (b.dataset.play) speak(items.find((i) => i.id === b.dataset.play).text, you);
    else if (b.dataset.star) {
      const on = toggleNotebook(items.find((i) => i.id === b.dataset.star));
      b.classList.toggle('on', on);
      b.innerHTML = on ? icon.starFill : icon.star;
      toast(on ? '已加入單字本 ⭐' : '已從單字本移除');
    }
  });

  list();
}
