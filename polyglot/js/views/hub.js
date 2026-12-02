// 語言選單：三個語言的進度一覽
import { addDays, esc, minutes, todayStr } from '../util.js';
import { LANGS, LANG_CODES } from '../langs.js';
import { peek } from '../store.js';
import { isActiveDay } from '../plan.js';
import { icon } from '../icons.js';


function stats(lang) {
  const st = peek(lang);
  if (!st) return null;
  const today = todayStr();
  const days = st.days || {};
  let cur = isActiveDay(days[today]) ? today : addDays(today, -1);
  let streak = 0;
  while (isActiveDay(days[cur])) {
    streak += 1;
    cur = addDays(cur, -1);
  }
  const done = Object.entries(st.lessons || {}).filter(([id, l]) => /^w\d+d\d+$/.test(id) && l.completedAt).length;
  const total = Object.values(days).reduce((s, d) => s + minutes(d.seconds), 0);
  return { streak, done, todayMin: minutes(days[today]?.seconds), goal: st.settings?.dailyGoal || 30, total, cards: Object.keys(st.notebook || {}).length };
}

const SCENES = {
  fr: ['☕ 咖啡館與麵包店', '🍷 波爾多品酒', '🏢 巴黎辦公室會議'],
  es: ['🍤 馬德里 Tapas', '💃 塞維亞佛朗明哥', '🏭 墨西哥蒙特雷工廠'],
  ja: ['🍜 拉麵券売機', '♨️ 京都旅館', '🤝 名刺交換と会議'],
};

export function renderHub(root) {
  root.innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <div class="eyebrow">Polyglot Society · 法・西・日</div>
        <h1>今天想練哪一種語言？</h1>
        <p class="lede">和英文站 Small Talk Society 同一套方法：每天 30 分鐘，先聽懂整段對話、跟讀模仿，再「看中文直接說外語」，答得越輕鬆、下次複習間隔越長。每個語言 12 週情境課：旅行 → 商務 → 生活與觀點 → 產業深聊，另有練功房（對話續航包、數字反射、AI 對話夥伴…）。</p>
      </div>
    </section>

    <section class="lang-grid">
      ${LANG_CODES.map((code) => {
        const L = LANGS[code];
        const s = stats(code);
        return `
        <a class="card lang-card" data-lang="${code}" href="#/${code}">
          <div class="lang-card-head">
            <span class="lang-flag" aria-hidden="true">${L.flag}</span>
            <div><div class="lang-native" lang="${code}">${esc(L.native)}</div><div class="muted small">${esc(L.zh)} · ${esc(L.tagline)}</div></div>
          </div>
          <div class="lang-brand" lang="${code}">${esc(L.brand)}</div>
          <div class="chips">${SCENES[code].map((t) => `<span class="chip">${t}</span>`).join('')}</div>
          ${
            s
              ? `<div class="lang-stats">
                  <span>${icon.flame}${s.streak} 天</span>
                  <span>完成 ${s.done} 堂</span>
                  <span>今日 ${s.todayMin}/${s.goal} 分</span>
                  <span>單字本 ${s.cards}</span>
                </div>
                <span class="btn primary">${s.done || s.total ? '繼續學習' : '開始第一課'} ${icon.arrow}</span>`
              : `<span class="btn primary">開始第一課 ${icon.arrow}</span>`
          }
        </a>`;
      }).join('')}
    </section>

    <section class="card">
      <h2 class="chart-title">Toko 學習法：每天 5 步驟</h2>
      <ol class="prep">
        <li><b>暖身複習</b>：到期的卡片看中文、直接說外語（間隔重複 SM-2）</li>
        <li><b>聽懂對話</b>：逐句聽、看中外對照，記下重點片語、發音重點與在地小知識</li>
        <li><b>跟讀模仿</b>：錄音辨識你說的話，標出漏掉的部分，並回放自己的聲音和原音對照</li>
        <li><b>Toko 中翻外</b>：只看中文提示，開口說出整句，對答案後自評</li>
        <li><b>今日作業</b>：把今天的句型用在自己的生活，可打字或口述</li>
      </ol>
      <p class="muted small">三個語言的進度、單字本、設定各自獨立，可以同時學。建議用 Chrome 或 Edge（語音最完整）；手機用 Safari／Chrome「加入主畫面」就能像 App 一樣使用。</p>
      <div class="btn-row"><a class="btn ghost" href="../">← 英文：Small Talk Society</a></div>
    </section>
  `;
}
