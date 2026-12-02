// 口說里程碑：每月錄一段 2 分鐘自我介紹（存在這台裝置），搭配 can-do 能力清單看進步
import { esc, formatDate, toast, todayStr } from '../util.js';
import { getState, save } from '../store.js';
import { captureSpeech, canRecord, canRecognize } from '../speech.js';
import { tokenize } from '../text.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';
import { putAudio, getAudio, deleteAudio } from '../idb.js';
import { correctAnswer, hasAi } from '../ai.js';

const MAX_SEC = 120;

/** can-do 能力清單（CEFR；日文附 JLPT 對照） */
const CANDO = [
  {
    level: 'A1',
    ja: 'N5',
    items: ['能自我介紹：名字、來自哪裡、做什麼工作', '能在咖啡館、餐廳點餐並結帳', '能問路，聽懂簡單的方向指示', '能聽懂價格、時間、日期', '聽不懂時能請對方重複或說慢一點'],
  },
  {
    level: 'A2',
    ja: 'N4',
    items: ['能聊週末或上次旅行做了什麼', '能說明自己的工作內容與公司在做什麼', '能處理飯店、交通、購物的小狀況', '能聽懂慢速日常對話的大意', '能約時間、改時間、確認細節'],
  },
  {
    level: 'B1',
    ja: 'N3',
    items: ['能講一段 2 分鐘的經歷或故事', '能表達意見、給理由，並同意或反對', '能跟上母語者放慢一點的閒聊，聽懂七成以上', '能在會議中報告進度與數字', '能和業界朋友聊產品、市場、供應鏈的基本話題'],
  },
  {
    level: 'B2',
    ja: 'N2',
    items: ['能以正常語速參與多人討論', '能在談判中提出條件、讓步與折衷', '能聽懂產業新聞與 Podcast 的大部分內容', '能即時處理客訴或品質問題', '能用幽默與閒聊建立關係'],
  },
];

const PROMPTS = {
  fr: 'Présentez-vous et parlez de votre travail : votre entreprise, votre poste, et ce qui vous occupe en ce moment.',
  es: 'Preséntese y hable de su trabajo: su empresa, su puesto y en qué está trabajando ahora.',
  ja: '自己紹介をして、仕事について話してください。会社、担当、最近取り組んでいること。',
};

function metrics(text, seconds) {
  const tokens = tokenize(text || '');
  const n = tokens.length;
  const uniq = new Set(tokens).size;
  const perMin = seconds ? Math.round((n / seconds) * 60) : 0;
  return { words: n, uniq, perMin };
}

export function renderMilestones(root) {
  const st = getState();
  st.milestones ||= [];
  st.cando ||= {};
  let rec = null; // 錄音中的 session
  let timer = null;
  let started = 0;
  let live = '';
  const unit = L.script === 'ja' ? '字' : '字';

  function history() {
    if (!st.milestones.length) return '<p class="muted">還沒有錄音。第一段就是你的起點，下個月再錄一次就能比較。</p>';
    return `
      <div class="table-wrap"><table class="log-table">
        <thead><tr><th>日期</th><th>長度</th><th>${unit}數</th><th>每分鐘</th>${L.script === 'ja' ? '' : '<th>不同的字</th>'}<th></th></tr></thead>
        <tbody>${[...st.milestones]
          .reverse()
          .map(
            (m) => `
          <tr>
            <td>${formatDate(m.date)}</td><td>${m.seconds} 秒</td><td>${m.words}</td><td>${m.perMin}</td>${L.script === 'ja' ? '' : `<td>${m.uniq}</td>`}
            <td class="nowrap"><button class="icon-btn" data-mplay="${m.id}" title="播放">${icon.play}</button><button class="icon-btn" data-mshow="${m.id}" title="看文字">${icon.eye}</button><button class="icon-btn" data-mdel="${m.id}" title="刪除">${icon.trash}</button></td>
          </tr>
          <tr class="m-detail" data-mrow="${m.id}" hidden><td colspan="6"><div lang="${L.code}">${esc(m.transcript) || '<span class="muted">（沒有辨識文字）</span>'}</div>
            ${hasAi() && m.transcript ? `<button class="btn small" data-mai="${m.id}">🤖 AI 講評</button><div data-mairesult="${m.id}"></div>` : ''}</td></tr>`,
          )
          .join('')}</tbody></table></div>`;
  }

  function render() {
    const doneCount = Object.keys(st.cando).length;
    const total = CANDO.reduce((s, l) => s + l.items.length, 0);
    const last = st.milestones[st.milestones.length - 1];
    const due = !last || last.date.slice(0, 7) !== todayStr().slice(0, 7);
    root.innerHTML = `
      <nav class="crumbs"><a href="#/gym">練功房</a> / 口說里程碑</nav>
      <h1 class="page-title">${L.flag} 口說里程碑 <small>每月一次，看得見的進步</small></h1>

      <section class="card">
        <h2 class="chart-title">本月錄音 ${due ? '<span class="next-badge">本月還沒錄</span>' : '<span class="done-badge">本月已完成</span>'}</h2>
        <p>題目：<span lang="${L.code}">${esc(PROMPTS[L.code])}</span></p>
        <p class="muted small">說滿 2 分鐘（最多 ${MAX_SEC} 秒），不要先寫稿。錄音只存在這台裝置；系統會記下長度、${unit}數與每分鐘${unit}數，下個月對照。</p>
        ${!canRecord && !canRecognize ? '<div class="notice">此瀏覽器不支援錄音，請改用 Chrome、Edge 或 Safari。</div>' : ''}
        <div class="btn-row">
          <button class="btn ${rec ? 'recording' : 'primary'}" data-rec>${rec ? `${icon.stop}<span>錄音中 <b data-sec>0</b> 秒，按這裡結束</span>` : `${icon.mic}<span>開始錄音</span>`}</button>
        </div>
        <div class="muted small" data-live lang="${L.code}">${esc(live)}</div>
      </section>

      <section class="card">
        <h2 class="chart-title">錄音紀錄</h2>
        ${history()}
      </section>

      <section class="card">
        <h2 class="chart-title">能力清單 <small>已達成 ${doneCount} / ${total}</small></h2>
        <p class="muted small">做得到才勾（例：真的在對話中做到過）。目標：B1 全部勾完，就能跟當地人與業界朋友聊出 7–8 成。</p>
        ${CANDO.map(
          (lv) => `
          <h3 class="kana-sub">${lv.level}${L.code === 'ja' ? `（約 JLPT ${lv.ja}）` : ''} · ${lv.items.filter((_, i) => st.cando[`${lv.level}-${i}`]).length}/${lv.items.length}</h3>
          <div class="cando">${lv.items
            .map((t, i) => {
              const k = `${lv.level}-${i}`;
              return `<label class="switch"><input type="checkbox" data-cando="${k}" ${st.cando[k] ? 'checked' : ''}><span>${esc(t)}${st.cando[k] ? ` <small class="muted">${esc(st.cando[k])}</small>` : ''}</span></label>`;
            })
            .join('')}</div>`,
        ).join('')}
      </section>`;
    bind();
  }

  async function stop() {
    if (!rec) return;
    const session = rec;
    rec = null;
    clearInterval(timer);
    const seconds = Math.min(MAX_SEC, Math.round((Date.now() - started) / 1000));
    const { text, audioBlob } = await session.stop();
    const id = `m${Date.now()}`;
    const m = { id, date: todayStr(), seconds, transcript: text || '', ...metrics(text, seconds), hasAudio: false };
    if (audioBlob) {
      try {
        await putAudio(id, audioBlob);
        m.hasAudio = true;
      } catch {
        toast('錄音檔無法儲存（瀏覽器限制），只保留文字紀錄');
      }
    }
    st.milestones.push(m);
    save();
    live = '';
    toast('已儲存本月錄音 🏁');
    render();
  }

  function bind() {
    root.querySelector('[data-rec]').addEventListener('click', async () => {
      if (rec) return stop();
      try {
        live = '';
        rec = await captureSpeech({ record: true, onInterim: (t) => ((live = t), (root.querySelector('[data-live]').textContent = t)) });
        started = Date.now();
        render();
        timer = setInterval(() => {
          const sec = Math.round((Date.now() - started) / 1000);
          const el = root.querySelector('[data-sec]');
          if (el) el.textContent = sec;
          if (sec >= MAX_SEC || !root.isConnected) stop();
        }, 500);
      } catch {
        toast('無法使用麥克風，請確認瀏覽器權限');
      }
    });
    root.querySelectorAll('[data-cando]').forEach((c) =>
      c.addEventListener('change', () => {
        if (c.checked) st.cando[c.dataset.cando] = todayStr();
        else delete st.cando[c.dataset.cando];
        save();
        render();
      }),
    );
    root.querySelectorAll('[data-mplay]').forEach((b) =>
      b.addEventListener('click', async () => {
        const blob = await getAudio(b.dataset.mplay).catch(() => null);
        if (!blob) return toast('這段沒有錄音檔（可能在其他裝置錄的）');
        new Audio(URL.createObjectURL(blob)).play();
      }),
    );
    root.querySelectorAll('[data-mshow]').forEach((b) =>
      b.addEventListener('click', () => {
        const row = root.querySelector(`[data-mrow="${b.dataset.mshow}"]`);
        row.hidden = !row.hidden;
      }),
    );
    root.querySelectorAll('[data-mdel]').forEach((b) =>
      b.addEventListener('click', async () => {
        if (!confirm('確定刪除這段錄音紀錄？')) return;
        st.milestones = st.milestones.filter((m) => m.id !== b.dataset.mdel);
        save();
        await deleteAudio(b.dataset.mdel).catch(() => {});
        render();
      }),
    );
    root.querySelectorAll('[data-mai]').forEach((b) =>
      b.addEventListener('click', async () => {
        const m = st.milestones.find((x) => x.id === b.dataset.mai);
        const out = root.querySelector(`[data-mairesult="${m.id}"]`);
        b.disabled = true;
        out.textContent = 'AI 講評中⋯';
        try {
          const r = await correctAnswer({ question: PROMPTS[L.code], answer: m.transcript });
          out.innerHTML = `<div class="reveal ai-box"><div class="label">評分 ${r.score} / 5</div><p class="note">${esc(r.explanation_zh).replace(/・/g, '<br>・')}</p><div class="label">更道地的版本</div><div lang="${L.code}">${esc(r.natural.replace(/\{([^{}|]+)\|[^{}|]+\}/g, '$1'))}</div><div class="muted small">${esc(r.natural_zh)}</div></div>`;
        } catch (e) {
          out.textContent = e.message;
        }
        b.disabled = false;
      }),
    );
  }

  render();
}

export { CANDO };
