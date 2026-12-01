// 「聽懂對話」：逐句播放、中外對照、收藏、片語、發音重點
import { esc, toast } from '../util.js';
import { speak, speakSequence, stopSpeaking } from '../speech.js';
import { getState, settings, update } from '../store.js';
import { speakerGender, tokoItems } from '../course.js';
import { toggleNotebook } from '../plan.js';
import { fill, show } from '../script.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';

/** 外文顯示用的 span：帶 lang 屬性，日文字型與讀音才會正確 */
export const tl = (text, cls = 'tl', opts) => `<span class="${cls}" lang="${L.code}">${show(text, opts)}</span>`;

/** 中文與外文的顯示切換（中文、日文讀音） */
export function displayToggles({ zh = true } = {}) {
  const s = settings();
  return `
    ${zh ? `<label class="switch"><input type="checkbox" data-toggle="showZh" ${s.showZh ? 'checked' : ''}><span>顯示中文</span></label>` : ''}
    ${L.script === 'ja' ? `<label class="switch"><input type="checkbox" data-toggle="furigana" ${s.furigana ? 'checked' : ''}><span>顯示讀音（ふりがな）</span></label>` : ''}`;
}

export function bindToggles(root) {
  root.querySelectorAll('[data-toggle]').forEach((el) =>
    el.addEventListener('change', () => {
      const key = el.dataset.toggle;
      update((s) => (s.settings[key] = el.checked));
      applyDisplay(document.body);
    }),
  );
  applyDisplay(document.body);
}

/** 依設定隱藏中文／讀音（掛在 body 上，所有頁面一致） */
export function applyDisplay(el) {
  const s = settings();
  el.classList.toggle('hide-zh', !s.showZh);
  el.classList.toggle('hide-rt', L.script === 'ja' && !s.furigana);
}

export function mountDialogue(root, lesson, { onComplete, done }) {
  const name = settings().name;
  const gender = (line) => (line.you ? settings().youGender : speakerGender(lesson, line.speaker));
  const opt = (line) => ({ locale: lesson.locale, gender: gender(line) });
  const saved = (id) => !!getState().notebook[id];
  const itemsById = new Map(tokoItems(lesson).map((it) => [it.id, it]));

  const star = (id) =>
    `<button class="icon-btn star ${saved(id) ? 'on' : ''}" data-star="${id}" title="收藏到單字本">${saved(id) ? icon.starFill : icon.star}</button>`;

  root.innerHTML = `
    <div class="toolbar">
      <button class="btn primary" data-act="all">${icon.headphones}<span>播放整段</span></button>
      <button class="btn" data-act="all-slow">${icon.slow}<span>慢速整段</span></button>
      ${displayToggles()}
    </div>
    <div class="chat">
      ${lesson.lines
        .map(
          (l, i) => `
        <div class="bubble-row ${l.you ? 'me' : ''}" data-line="${i}">
          <div class="bubble">
            <div class="who">${l.you ? `You（${esc(name)}）` : esc(l.speaker)}</div>
            <div class="en">${tl(l.text)}</div>
            <div class="zh">${esc(fill(l.zh))}</div>
          </div>
          <div class="bubble-tools">
            <button class="icon-btn" data-play="${i}" title="播放">${icon.play}</button>
            <button class="icon-btn" data-slow="${i}" title="慢速">${icon.slow}</button>
            ${l.you ? star(l.id) : ''}
          </div>
        </div>`,
        )
        .join('')}
    </div>

    <h3 class="section-title">重點片語 <small>Key Phrases</small></h3>
    <div class="phrase-grid">
      ${lesson.phrases
        .map(
          (p, i) => `
        <div class="phrase card">
          <div class="phrase-head">
            <div class="en">${tl(p.text)}</div>
            <div class="tools"><button class="icon-btn" data-pplay="${i}" title="播放">${icon.play}</button>${star(p.id)}</div>
          </div>
          <div class="zh">${esc(fill(p.zh))}</div>
          <div class="note">${esc(p.note)}</div>
        </div>`,
        )
        .join('')}
    </div>

    <h3 class="section-title">${esc(L.accentTitle)} <small>${esc(L.accentEn)}</small></h3>
    <div class="accent-list">
      ${lesson.accent
        .map(
          (a, i) => `
        <div class="accent card">
          <button class="icon-btn" data-aplay="${i}" title="播放">${icon.play}</button>
          <div><div class="accent-word">${tl(a.word)} <span class="sound">/${esc(a.sound)}/</span></div>
          <div class="note">${esc(a.note)}</div></div>
        </div>`,
        )
        .join('')}
    </div>

    <div class="insider card">
      <div class="insider-title">Insider Tip · 在地人才知道</div>
      <p>${esc(fill(lesson.tip))}</p>
    </div>

    ${
      lesson.sources?.length
        ? `<div class="sources card"><div class="insider-title">本週話題來源 · Read More</div><ul>${lesson.sources
            .map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a></li>`)
            .join('')}</ul></div>`
        : ''
    }

    <div class="complete-bar">
      ${done ? `<span class="done-badge">${icon.check} 已完成「聽懂對話」</span>` : ''}
      <button class="btn primary big" data-act="complete">${done ? '前往下一步：跟讀' : '我聽懂了，完成此步驟'}</button>
    </div>
  `;

  bindToggles(root);
  const chat = root.querySelector('.chat');
  const highlight = (i) => {
    chat.querySelectorAll('.bubble-row').forEach((el) => el.classList.toggle('playing', Number(el.dataset.line) === i));
    const el = chat.querySelector(`[data-line="${i}"]`);
    if (el && i >= 0) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  const playAll = (rateMul) =>
    speakSequence(
      lesson.lines.map((l) => ({ text: l.text, ...opt(l), rateMul })),
      highlight,
    ).then(() => highlight(-1));

  const youOpt = { gender: settings().youGender, locale: lesson.locale };

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const d = btn.dataset;
    if (d.act === 'all') playAll(1);
    else if (d.act === 'all-slow') playAll(0.75);
    else if (d.act === 'complete') {
      stopSpeaking();
      onComplete();
    } else if (d.play || d.slow) {
      const i = Number(d.play ?? d.slow);
      const l = lesson.lines[i];
      highlight(i);
      speak(l.text, { ...opt(l), rateMul: d.slow ? 0.7 : 1 }).then(() => highlight(-1));
    } else if (d.pplay) speak(lesson.phrases[Number(d.pplay)].text, youOpt);
    else if (d.aplay) speak(lesson.accent[Number(d.aplay)].word, { ...youOpt, rateMul: 0.8 });
    else if (d.star) {
      const item = itemsById.get(d.star);
      const on = toggleNotebook(item);
      root.querySelectorAll(`[data-star="${d.star}"]`).forEach((b) => {
        b.classList.toggle('on', on);
        b.innerHTML = on ? icon.starFill : icon.star;
      });
      toast(on ? '已加入單字本 ⭐' : '已從單字本移除');
    }
  });
}
