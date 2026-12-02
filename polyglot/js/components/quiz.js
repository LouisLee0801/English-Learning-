// 先盲聽再答題：隱藏對話文字、播放整段，答完 3 題才顯示原文
import { esc, shuffle } from '../util.js';
import { speakSequence, stopSpeaking } from '../speech.js';
import { lessonLog, save, settings } from '../store.js';
import { speakerGender } from '../course.js';
import { show } from '../script.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';

export function mountQuiz(root, lesson, dialogueHost) {
  const quiz = lesson.quiz;
  if (!quiz?.length) return;
  const log = lessonLog(lesson.id);
  const best = log.best.quiz;
  const opt = (line) => ({ gender: line.you ? settings().youGender : speakerGender(lesson, line.speaker), locale: lesson.locale });
  const answers = new Map();
  let order = []; // 每題選項的顯示順序（打散，避免答案位置有規律）

  function intro() {
    dialogueHost.classList.remove('quiz-mode');
    root.innerHTML = `
      <div class="card quiz-intro">
        <div><b>🎧 先盲聽測驗（${quiz.length} 題）</b>
        <div class="muted small">不看字，先聽整段對話、回答理解題，再看原文。訓練「聽得懂真人」最直接的方法。${best != null ? `最佳紀錄 ${best}/${quiz.length}` : ''}</div></div>
        <button class="btn primary small" data-qstart>${icon.headphones}<span>開始</span></button>
      </div>`;
    root.querySelector('[data-qstart]').addEventListener('click', start);
  }

  function start() {
    answers.clear();
    order = quiz.map((q) => shuffle(q[1].map((_, k) => k)));
    dialogueHost.classList.add('quiz-mode');
    render(false);
    play();
  }

  const play = (rateMul = 1) => speakSequence(lesson.lines.map((l) => ({ text: l.text, ...opt(l), rateMul })));

  function render(checked) {
    const score = quiz.filter((q, i) => answers.get(i) === q[2]).length;
    root.innerHTML = `
      <div class="card quiz-card">
        <div class="btn-row tight">
          <button class="btn small" data-qplay>${icon.play}<span>再聽一次</span></button>
          <button class="btn small" data-qslow>${icon.slow}<span>慢速</span></button>
          <span class="muted small">對話文字已隱藏，答完再看。</span>
        </div>
        ${quiz
          .map(
            ([q, options, ans], i) => `
          <div class="quiz-q">
            <div class="quiz-question" lang="${L.code}">${i + 1}. ${show(q)}</div>
            <div class="quiz-options">
              ${order[i]
                .map((k) => {
                  const o = options[k];
                  const picked = answers.get(i) === k;
                  const cls = checked ? (k === ans ? 'right' : picked ? 'wrong' : '') : picked ? 'picked' : '';
                  return `<button class="quiz-opt ${cls}" data-q="${i}" data-o="${k}" ${checked ? 'disabled' : ''} lang="${L.code}">${show(o)}</button>`;
                })
                .join('')}
            </div>
          </div>`,
          )
          .join('')}
        <div class="btn-row">
          ${
            checked
              ? `<div class="score ${score === quiz.length ? 'great' : score >= 2 ? 'good' : 'low'}">答對 ${score} / ${quiz.length}</div>
                 <button class="btn" data-qagain>再測一次</button>`
              : `<button class="btn primary" data-qcheck ${answers.size < quiz.length ? 'disabled' : ''}>交卷，顯示原文 ${icon.arrow}</button>`
          }
        </div>
      </div>`;
    root.querySelector('[data-qplay]')?.addEventListener('click', () => play(1));
    root.querySelector('[data-qslow]')?.addEventListener('click', () => play(0.75));
    root.querySelectorAll('[data-q]').forEach((b) =>
      b.addEventListener('click', () => {
        answers.set(Number(b.dataset.q), Number(b.dataset.o));
        render(false);
      }),
    );
    root.querySelector('[data-qcheck]')?.addEventListener('click', () => {
      stopSpeaking();
      log.best.quiz = Math.max(log.best.quiz || 0, score);
      save();
      dialogueHost.classList.remove('quiz-mode');
      render(true);
    });
    root.querySelector('[data-qagain]')?.addEventListener('click', start);
  }

  intro();
}
