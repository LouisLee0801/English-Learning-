// 文法換字：一個文法點＋例句＋換字練習（用 Toko 練習元件出題）
import { esc } from '../util.js';
import { speak } from '../speech.js';
import { settings } from '../store.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';
import { mountDrill } from './drill.js';
import { tl } from './dialogue.js';

/** 文法點的說明卡（課程頁與文法總覽共用） */
export function grammarCard(g) {
  return `
    <div class="card grammar-card">
      <div class="eyebrow">Grammar · 文法重點</div>
      <h3 class="grammar-title">${esc(g.title)}</h3>
      <div class="pattern" lang="${L.code}">${esc(g.pattern)}</div>
      <p>${esc(g.explain)}</p>
      <div class="accent-list">
        ${g.examples
          .map(
            ([text, zh], i) => `
          <div class="accent">
            <button class="icon-btn" data-gplay="${i}" title="播放">${icon.play}</button>
            <div><div class="accent-word">${tl(text)}</div><div class="note">${esc(zh)}</div></div>
          </div>`,
          )
          .join('')}
      </div>
    </div>`;
}

export function mountGrammar(root, lesson, { onDone }) {
  const g = lesson.grammar;
  root.innerHTML = `
    ${grammarCard(g)}
    <div class="howto card"><b>換字練習：</b>看中文提示裡括號標出的變化，自己換掉句子的一部分再說出來。不是背句子，是練「同一個句型套進新內容」。<span class="muted small">鍵盤：Enter 對答案、1–4 自評。</span></div>
    <div class="drill-host"></div>`;
  root.querySelectorAll('[data-gplay]').forEach((b) =>
    b.addEventListener('click', () => speak(g.examples[Number(b.dataset.gplay)][0], { gender: settings().youGender, locale: lesson.locale })),
  );
  const items = g.drills.map(([zh, text], i) => ({ id: `${lesson.id}-G${i}`, text, zh, locale: lesson.locale, phrase: true }));
  mountDrill(root.querySelector('.drill-host'), { items, onDone });
}
