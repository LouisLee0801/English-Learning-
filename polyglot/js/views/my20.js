// 我的 20 題：初次見面一定會被問的問題，寫出自己的答案、AI 校正、加入複習
import { esc, toast, todayStr } from '../util.js';
import { TOOLKIT } from '../course.js';
import { getState, save, settings } from '../store.js';
import { addToNotebook } from '../plan.js';
import { speak, canRecognize } from '../speech.js';
import { fill, show } from '../script.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';
import { bindMic } from '../components/mic.js';
import { mountDrill } from '../components/drill.js';
import { tl } from '../components/dialogue.js';
import { correctAnswer, hasAi } from '../ai.js';

export function renderMy20(root) {
  const qs = TOOLKIT?.my20;
  if (!qs) {
    root.innerHTML = '<div class="card empty">「我的 20 題」還在準備中。<a href="#/gym">回練功房</a></div>';
    return;
  }
  const st = getState();
  st.my20 ||= {};
  const ans = (i) => (st.my20[i] ||= { text: '' });
  const you = { gender: settings().youGender };
  const ai = {}; // 題號 -> AI 校正結果（不存檔）
  let open = qs.findIndex((_, i) => !ans(i).text?.trim());
  if (open < 0) open = 0;

  function card(q, i) {
    const a = ans(i);
    const isOpen = i === open;
    const r = ai[i];
    return `
      <div class="card my20 ${isOpen ? 'open' : ''} ${a.text?.trim() ? 'answered' : ''}" data-card="${i}">
        <button class="my20-head" data-open="${i}">
          <span class="pill">${i + 1}</span>
          <span class="my20-q">${tl(q.q)}<span class="muted small">${esc(q.zh)}</span></span>
          <span class="done-badge">${a.text?.trim() ? icon.check : ''}</span>
        </button>
        ${
          isOpen
            ? `
          <div class="btn-row tight"><button class="btn small" data-qplay="${i}">${icon.play}<span>聽問題</span></button></div>
          <textarea class="drill-input" rows="3" lang="${L.code}" data-ans="${i}" placeholder="用${L.zh}寫下你自己的回答（2–3 句）">${esc(a.text)}</textarea>
          <div class="btn-row">
            ${canRecognize ? `<button class="btn mic" data-mic="${i}"></button>` : ''}
            ${hasAi() ? `<button class="btn" data-ai="${i}">🤖 AI 校正</button>` : `<a class="btn ghost small" href="#/coach">設定 AI 校正</a>`}
            <button class="btn" data-sample="${i}">看範例</button>
            <button class="btn primary" data-add="${i}">加入複習</button>
          </div>
          <div data-sample-box="${i}" hidden>
            <div class="reveal">
              <div class="label">範例（台灣供應鏈／科技業人設）</div>
              <div class="target">${tl(q.sample)}</div>
              <div class="muted">${esc(fill(q.sampleZh))}</div>
              <p class="note">💡 ${esc(fill(q.tip))}</p>
              <button class="btn small" data-splay="${i}">${icon.play}<span>播放範例</span></button>
            </div>
          </div>
          ${
            r
              ? `<div class="reveal ai-box">
                  <div class="label">修正後</div><div class="target" lang="${L.code}">${show(r.corrected)}</div>
                  <div class="label">更道地的說法</div><div class="target" lang="${L.code}">${show(r.natural)}</div><div class="muted">${esc(r.natural_zh)}</div>
                  <p class="note">${esc(r.explanation_zh).replace(/・/g, '<br>・')}</p>
                  <div class="btn-row tight"><button class="btn small" data-nplay="${i}">${icon.play}<span>播放</span></button><button class="btn small primary" data-use="${i}">採用道地說法</button></div>
                </div>`
              : ''
          }`
            : ''
        }
      </div>`;
  }

  function render() {
    const done = qs.filter((_, i) => ans(i).text?.trim()).length;
    root.innerHTML = `
      <nav class="crumbs"><a href="#/gym">練功房</a> / 我的 20 題</nav>
      <h1 class="page-title">${L.flag} 我的 20 題 <small>已寫 ${done} / 20</small></h1>
      <p class="lede">初次見面的對話 80% 都在這 20 題裡。寫出<b>你自己的</b>答案（不是背範例），校正後加入複習，練到脫口而出。</p>
      <div class="btn-row"><button class="btn primary" data-practice ${done ? '' : 'disabled'}>練習我寫好的答案（${done} 題）</button></div>
      <div class="my20-list">${qs.map(card).join('')}</div>`;
    bind();
  }

  /** 不重畫整頁（避免打字時失去焦點），只更新完成數與練習按鈕 */
  function refreshCount() {
    const done = qs.filter((_, i) => ans(i).text?.trim()).length;
    const btn = root.querySelector('[data-practice]');
    if (btn) {
      btn.disabled = !done;
      btn.textContent = `練習我寫好的答案（${done} 題）`;
    }
    const small = root.querySelector('.page-title small');
    if (small) small.textContent = `已寫 ${done} / 20`;
  }

  function addCard(i) {
    const a = ans(i);
    if (!a.text?.trim()) return toast('先寫下你的回答');
    const id = `my20-${i}`;
    delete st.notebook[id];
    addToNotebook({ id, text: a.text.trim(), zh: `【我的 20 題】${qs[i].zh}`, note: qs[i].q.replace(/\{([^{}|]+)\|[^{}|]+\}/g, '$1'), lessonId: 'my20' });
    save();
    toast('已加入複習（看中文問題，說出你的回答）');
  }

  function bind() {
    root.querySelectorAll('[data-open]').forEach((b) =>
      b.addEventListener('click', () => {
        open = Number(b.dataset.open) === open ? -1 : Number(b.dataset.open);
        render();
      }),
    );
    root.querySelectorAll('[data-ans]').forEach((ta) => {
      let t;
      ta.addEventListener('input', () => {
        const a = ans(Number(ta.dataset.ans));
        a.text = ta.value;
        a.updatedAt = todayStr();
        clearTimeout(t);
        t = setTimeout(save, 500);
        refreshCount();
      });
    });
    root.querySelectorAll('[data-mic]').forEach((b) => {
      const i = Number(b.dataset.mic);
      const ta = root.querySelector(`[data-ans="${i}"]`);
      const base = () => (ta.value ? ta.value.replace(/\s*$/, L.script === 'ja' ? '' : ' ') : '');
      let prefix = '';
      bindMic(b, {
        label: '口述',
        onInterim: (t) => (ta.value = prefix + t),
        onResult: ({ text }) => {
          ta.value = prefix + (text || '');
          ans(i).text = ta.value;
          save();
        },
      });
      b.addEventListener('click', () => (prefix = base()), { capture: true });
    });
    root.querySelectorAll('[data-qplay]').forEach((b) => b.addEventListener('click', () => speak(qs[Number(b.dataset.qplay)].q, { gender: 'f' })));
    root.querySelectorAll('[data-splay]').forEach((b) => b.addEventListener('click', () => speak(qs[Number(b.dataset.splay)].sample, you)));
    root.querySelectorAll('[data-nplay]').forEach((b) => b.addEventListener('click', () => speak(ai[Number(b.dataset.nplay)].natural, you)));
    root.querySelectorAll('[data-sample]').forEach((b) =>
      b.addEventListener('click', () => {
        const box = root.querySelector(`[data-sample-box="${b.dataset.sample}"]`);
        box.hidden = !box.hidden;
      }),
    );
    root.querySelectorAll('[data-ai]').forEach((b) =>
      b.addEventListener('click', async () => {
        const i = Number(b.dataset.ai);
        const text = ans(i).text?.trim();
        if (!text) return toast('先寫下你的回答');
        b.disabled = true;
        b.textContent = 'AI 校正中⋯';
        try {
          ai[i] = await correctAnswer({ question: qs[i].q.replace(/\{([^{}|]+)\|[^{}|]+\}/g, '$1'), answer: text });
        } catch (e) {
          toast(e.message);
        }
        render();
      }),
    );
    root.querySelectorAll('[data-use]').forEach((b) =>
      b.addEventListener('click', () => {
        const i = Number(b.dataset.use);
        ans(i).text = ai[i].natural;
        save();
        render();
      }),
    );
    root.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => addCard(Number(b.dataset.add))));
    root.querySelector('[data-practice]')?.addEventListener('click', () => {
      const items = qs
        .map((q, i) => ({ id: `my20-${i}`, text: ans(i).text?.trim(), zh: q.zh, phrase: false, context: { speaker: 'Q', text: q.q, zh: q.zh, gender: 'f' } }))
        .filter((it) => it.text);
      root.innerHTML = `<nav class="crumbs"><a href="#/my20">我的 20 題</a> / 練習</nav><div class="drill-host"></div>`;
      mountDrill(root.querySelector('.drill-host'), {
        items,
        onDone: (sum) => {
          root.querySelector('.drill-host').innerHTML = `<div class="card celebrate"><div class="big-emoji">🙋</div><h2>練習完成</h2><p>一次答對 <b>${sum.good}</b> / ${sum.total} 題</p><div class="btn-row center"><a class="btn primary" href="#/my20">回我的 20 題</a></div></div>`;
        },
      });
    });
  }

  render();
}
