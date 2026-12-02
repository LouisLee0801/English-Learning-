// 核心詞彙：依使用頻率排序，每天自動加入新詞到間隔複習
import { esc, toast, todayStr } from '../util.js';
import { VOCAB } from '../course.js';
import { getState, save, settings, update } from '../store.js';
import { addToNotebook } from '../plan.js';
import { cardStatus, STATUS_LABEL } from '../srs.js';
import { speak } from '../speech.js';
import { searchable } from '../script.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';
import { tl } from '../components/dialogue.js';

const PAGE = 120;

export function renderVocab(root) {
  if (!VOCAB.length) {
    root.innerHTML = '<div class="card empty">核心詞彙還在準備中。<a href="#/gym">回練功房</a></div>';
    return;
  }
  const levels = [...new Set(VOCAB.map((v) => v.level))];
  let level = 'all';
  let query = '';
  let shown = PAGE;
  const nb = () => getState().notebook;

  function stats() {
    const inNb = VOCAB.filter((v) => nb()[v.id]);
    return { added: inNb.length, mastered: inNb.filter((v) => cardStatus(nb()[v.id].srs) === 'mastered').length };
  }

  function filtered() {
    const q = query.toLowerCase();
    return VOCAB.filter((v) => (level === 'all' || v.level === level) && (!q || `${searchable(v.text)} ${v.zh}`.toLowerCase().includes(q)));
  }

  function addNext(n) {
    let added = 0;
    for (const v of VOCAB) {
      if (added >= n) break;
      if (nb()[v.id]) continue;
      addToNotebook({ id: v.id, text: v.text, zh: v.zh, note: `核心詞彙 · ${v.level}`, lessonId: 'vocab' }, { auto: true, due: todayStr() });
      added += 1;
    }
    save();
    return added;
  }

  function rows() {
    const list = filtered();
    return `
      ${list
        .slice(0, shown)
        .map((v) => {
          const c = nb()[v.id];
          const st = c ? cardStatus(c.srs) : null;
          return `
        <div class="vocab-row">
          <span class="vocab-rank muted small">${v.rank + 1}</span>
          <span class="vocab-word">${tl(v.text)}</span>
          <span class="vocab-zh">${esc(v.zh)}</span>
          <span class="badge level">${esc(v.level)}</span>
          ${c ? `<span class="badge ${st}">${STATUS_LABEL[st]}</span>` : `<button class="btn small ghost" data-add="${esc(v.id)}">加入</button>`}
          <button class="icon-btn" data-play="${esc(v.id)}" title="播放">${icon.play}</button>
        </div>`;
        })
        .join('')}
      ${list.length > shown ? `<div class="btn-row center"><button class="btn" data-more>再顯示 ${Math.min(PAGE, list.length - shown)} 個（共 ${list.length}）</button></div>` : ''}
      ${!list.length ? '<div class="card empty">沒有符合的詞。</div>' : ''}`;
  }

  function render() {
    const s = stats();
    const daily = Number(settings().dailyNew) || 0;
    root.innerHTML = `
      <nav class="crumbs"><a href="#/gym">練功房</a> / 核心詞彙</nav>
      <h1 class="page-title">${L.flag} 核心詞彙 <small>${VOCAB.length} 個 · 已加入 ${s.added} · 已熟練 ${s.mastered}</small></h1>
      <p class="lede">日常對話大約 2,000 個常用詞就能聽懂絕大部分。依頻率排序，每天自動加入新詞，在「暖身複習」裡看中文說${L.zh}。</p>
      <section class="card form">
        <div class="bar big"><i style="width:${Math.round((s.added / VOCAB.length) * 100)}%"></i></div>
        <label>每天自動加入新詞
          <select data-daily>${[0, 5, 10, 15, 20, 30].map((n) => `<option value="${n}" ${n === daily ? 'selected' : ''}>${n ? `${n} 個` : '關閉'}</option>`).join('')}</select>
        </label>
        <div class="btn-row"><button class="btn primary" data-addnext>現在再加 10 個新詞</button><a class="btn" href="#/review">去複習</a></div>
      </section>
      <div class="filters">
        <input class="search" type="search" placeholder="搜尋${L.zh}或中文⋯" value="${esc(query)}">
        <div class="chips"><button class="chip ${level === 'all' ? 'active' : ''}" data-level="all">全部</button>${levels.map((l) => `<button class="chip ${level === l ? 'active' : ''}" data-level="${l}">${l}</button>`).join('')}</div>
      </div>
      <div class="card vocab-list">${rows()}</div>`;
    root.querySelector('.search').addEventListener('input', (e) => {
      query = e.target.value.trim();
      shown = PAGE;
      root.querySelector('.vocab-list').innerHTML = rows();
    });
  }

  root.addEventListener('change', (e) => {
    if (e.target.dataset.daily != null) {
      update((st) => (st.settings.dailyNew = Number(e.target.value)));
      toast('已儲存');
    }
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const v = VOCAB.find((x) => x.id === (b.dataset.add || b.dataset.play));
    if (b.dataset.level) {
      level = b.dataset.level;
      shown = PAGE;
      render();
    } else if (b.dataset.more != null) {
      shown += PAGE;
      root.querySelector('.vocab-list').innerHTML = rows();
    } else if (b.dataset.addnext != null) {
      toast(`已加入 ${addNext(10)} 個新詞，今天就能複習`);
      render();
    } else if (b.dataset.add && v) {
      addToNotebook({ id: v.id, text: v.text, zh: v.zh, note: `核心詞彙 · ${v.level}`, lessonId: 'vocab' });
      save();
      render();
    } else if (b.dataset.play && v) speak(v.text, { gender: settings().youGender });
  });

  render();
}
