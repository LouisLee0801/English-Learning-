// 數字反射：聽到就寫（聽力）、看到就說（口說）。價格、百分比、時間、日期、大數字、日文量詞
import { esc } from '../util.js';
import { settings } from '../store.js';
import { speak, stopSpeaking } from '../speech.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';
import { bindMic } from '../components/mic.js';

const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[rand(0, arr.length - 1)];

const MONTHS = {
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
};

// 日文量詞：念法會變音，最容易聽錯
const COUNTERS = [
  { c: '本', zh: '細長物（瓶、筆）' },
  { c: '枚', zh: '薄片（紙、票）' },
  { c: '台', zh: '機器（電腦、車）' },
  { c: '個', zh: '小東西' },
  { c: '人', zh: '人數' },
  { c: '杯', zh: '杯' },
  { c: '回', zh: '次數' },
  { c: '階', zh: '樓層' },
];

/** 每種題型：產生 { say（給語音念）, show（畫面顯示）, answer（標準答案數字串）, hint（作答格式） } */
function modes() {
  const lc = L.locale;
  const fmt = (n, d = 0) => n.toLocaleString(lc, { minimumFractionDigits: d, maximumFractionDigits: d });
  const list = [
    {
      key: 'n100',
      label: '0–100',
      gen: () => {
        const n = rand(0, 100);
        return { say: String(n), show: String(n), answer: String(n), hint: '輸入數字' };
      },
    },
    {
      key: 'big',
      label: '大數字',
      gen: () => {
        const n = pick([rand(101, 999), rand(1000, 9999), rand(10000, 99999), rand(100000, 9999999)]);
        return { say: fmt(n), show: fmt(n), answer: String(n), hint: '輸入數字（不用逗號）' };
      },
    },
    {
      key: 'price',
      label: '價格',
      gen: () => {
        if (L.code === 'ja') {
          const n = pick([rand(100, 999), rand(1000, 9999), rand(10000, 99999)]);
          return { say: `${fmt(n)}円`, show: `${fmt(n)}円`, answer: String(n), hint: '輸入金額（日圓）' };
        }
        const e = rand(1, 199);
        const c = pick([0, 50, rand(10, 99)]);
        const v = e + c / 100;
        return { say: `${fmt(v, c ? 2 : 0)} €`, show: `${fmt(v, c ? 2 : 0)} €`, answer: c ? `${e}.${String(c).padStart(2, '0')}` : String(e), hint: '輸入金額，例：12.50' };
      },
    },
    {
      key: 'pct',
      label: '百分比',
      gen: () => {
        const whole = rand(0, 99);
        const dec = pick([0, 0, rand(1, 9)]);
        const v = whole + dec / 10;
        const s = L.code === 'ja' ? `${fmt(v, dec ? 1 : 0)}%` : `${fmt(v, dec ? 1 : 0)} %`;
        return { say: s, show: s, answer: dec ? `${whole}.${dec}` : String(whole), hint: '輸入數字，例：3.5' };
      },
    },
    {
      key: 'time',
      label: '時間',
      gen: () => {
        const h = rand(0, 23);
        const m = pick([0, 15, 30, 45, rand(1, 59)]);
        const mm = String(m).padStart(2, '0');
        const s = L.code === 'fr' ? `${h}h${m ? mm : ''}` : L.code === 'ja' ? `${h}時${m ? `${m}分` : ''}` : `${h}:${mm}`;
        return { say: L.code === 'fr' ? `${h} heures${m ? ` ${m}` : ''}` : s, show: s, answer: `${h}:${mm}`, hint: '輸入 24 小時制，例：14:30' };
      },
    },
    {
      key: 'date',
      label: '日期',
      gen: () => {
        const mo = rand(1, 12);
        const d = rand(1, 28);
        const s = L.code === 'ja' ? `${mo}月${d}日` : L.code === 'fr' ? `le ${d === 1 ? '1er' : d} ${MONTHS.fr[mo - 1]}` : `el ${d} de ${MONTHS.es[mo - 1]}`;
        return { say: s, show: s, answer: `${mo}/${d}`, hint: '輸入「月/日」，例：3/14' };
      },
    },
  ];
  if (L.code === 'ja')
    list.push({
      key: 'counter',
      label: '量詞',
      gen: () => {
        const k = pick(COUNTERS);
        const n = rand(1, 10);
        return { say: `${n}${k.c}`, show: `${n}${k.c}`, answer: String(n), hint: `「${k.c}」= ${k.zh}，輸入數量`, counter: k };
      },
    });
  return list;
}

/** 只比數字：去掉空白、逗號，小數點統一成「.」 */
function normalize(s, mode) {
  let t = String(s).trim().replace(/[\s  ']/g, '');
  if (mode === 'time' || mode === 'date') {
    const nums = t.match(/\d+/g) || [];
    return mode === 'time' ? `${Number(nums[0] ?? -1)}:${String(Number(nums[1] ?? 0)).padStart(2, '0')}` : `${Number(nums[0] ?? -1)}/${Number(nums[1] ?? -1)}`;
  }
  if (mode === 'price' || mode === 'pct') t = t.replace(/(\d),(\d{1,2})(?!\d)/, '$1.$2');
  t = t.replace(/[,.](?=\d{3}(\D|$))/g, '');
  const m = t.match(/\d+(\.\d+)?/);
  return m ? String(Number(m[0])) : '';
}

export function renderNumbers(root) {
  const all = modes();
  let mode = all[0];
  let dir = 'listen'; // listen：聽到就寫；speak：看到就說
  let q = null;
  let state = 'ask';
  let input = '';
  let stats = { n: 0, ok: 0, streak: 0, t0: 0, ms: 0 };
  const voice = () => ({ gender: settings().youGender, locale: L.locale });

  function next() {
    q = mode.gen();
    state = 'ask';
    input = '';
    stats.t0 = Date.now();
    render();
    if (dir === 'listen') speak(q.say, voice());
  }

  function check(value) {
    const ok = normalize(value, mode.key) === normalize(q.answer, mode.key) && normalize(value, mode.key) !== '';
    stats.n += 1;
    stats.ms += Date.now() - stats.t0;
    if (ok) {
      stats.ok += 1;
      stats.streak += 1;
    } else stats.streak = 0;
    state = ok ? 'right' : 'wrong';
    input = value;
    render();
    if (dir === 'speak' || !ok) speak(q.say, voice());
  }

  function render() {
    root.innerHTML = `
      <nav class="crumbs"><a href="#/gym">練功房</a> / 數字反射</nav>
      <h1 class="page-title">${L.flag} 數字反射 <small>聽到就寫、看到就說</small></h1>
      <p class="lede">商務對話繞著數字轉：價格、百分比、交期、日期。目標是不用在腦中先翻成中文。</p>
      <div class="filters">
        <div class="chips">${all.map((m) => `<button class="chip ${m.key === mode.key ? 'active' : ''}" data-mode="${m.key}">${m.label}</button>`).join('')}</div>
        <div class="chips"><button class="chip ${dir === 'listen' ? 'active' : ''}" data-dir="listen">🎧 聽到就寫</button><button class="chip ${dir === 'speak' ? 'active' : ''}" data-dir="speak">🗣️ 看到就說</button></div>
      </div>
      <div class="card drill-card numbers-card">
        <div class="drill-top"><span class="pill">答對 ${stats.ok} / ${stats.n}</span><span class="muted small">連對 ${stats.streak}${stats.n ? ` · 平均 ${(stats.ms / stats.n / 1000).toFixed(1)} 秒` : ''}</span></div>
        ${
          !q
            ? `<div class="center"><button class="btn primary big" data-go>開始 ${icon.arrow}</button></div>`
            : `
          ${
            dir === 'listen'
              ? `<div class="num-prompt"><button class="btn" data-replay>${icon.play}<span>再聽一次</span></button><button class="btn" data-slow>${icon.slow}<span>慢速</span></button></div>
                 ${q.counter ? `<div class="muted center">${esc(q.hint)}</div>` : ''}
                 ${state === 'ask' ? `<input class="num-input" inputmode="decimal" data-input placeholder="${esc(q.hint)}" autocomplete="off">` : ''}`
              : `<div class="num-show" lang="${L.code}">${esc(q.show)}</div>
                 ${state === 'ask' ? `<div class="btn-row center"><button class="btn mic" data-mic></button><button class="btn ghost" data-reveal>直接聽答案</button></div><div class="muted small center">用${L.zh}念出來，辨識結果會轉成數字比對</div>` : ''}`
          }
          ${
            state !== 'ask'
              ? `<div class="score ${state === 'right' ? 'great' : 'low'}">${state === 'right' ? '答對了！' : `答案是 ${esc(q.show)}`}${input ? `<b class="muted">你：${esc(input)}</b>` : ''}</div>
                 <div class="btn-row center"><button class="btn" data-replay>${icon.play}<span>再聽</span></button><button class="btn primary" data-next>下一題 ${icon.arrow}</button></div>`
              : dir === 'listen'
                ? `<div class="btn-row center"><button class="btn primary" data-check>對答案</button></div>`
                : ''
          }`
        }
      </div>`;
    bind();
  }

  function bind() {
    root.querySelectorAll('[data-mode]').forEach((b) =>
      b.addEventListener('click', () => {
        mode = all.find((m) => m.key === b.dataset.mode);
        stats = { n: 0, ok: 0, streak: 0, t0: 0, ms: 0 };
        q ? next() : render();
      }),
    );
    root.querySelectorAll('[data-dir]').forEach((b) =>
      b.addEventListener('click', () => {
        dir = b.dataset.dir;
        q ? next() : render();
      }),
    );
    root.querySelector('[data-go]')?.addEventListener('click', next);
    root.querySelector('[data-next]')?.addEventListener('click', next);
    root.querySelectorAll('[data-replay]').forEach((b) => b.addEventListener('click', () => speak(q.say, voice())));
    root.querySelector('[data-slow]')?.addEventListener('click', () => speak(q.say, { ...voice(), rateMul: 0.7 }));
    root.querySelector('[data-reveal]')?.addEventListener('click', () => check(''));
    const inp = root.querySelector('[data-input]');
    if (inp) {
      inp.focus();
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.isComposing) check(inp.value);
      });
    }
    root.querySelector('[data-check]')?.addEventListener('click', () => check(inp?.value || ''));
    const mic = root.querySelector('[data-mic]');
    if (mic) bindMic(mic, { label: '開口說', locale: L.locale, onResult: ({ text }) => check(text || '') });
    if (state !== 'ask') {
      const onKey = (e) => {
        if (!root.isConnected) return document.removeEventListener('keydown', onKey);
        if (e.key === 'Enter') {
          document.removeEventListener('keydown', onKey);
          next();
        }
      };
      setTimeout(() => document.addEventListener('keydown', onKey), 0);
    }
  }

  stopSpeaking();
  render();
}

export const _normalize = normalize;
