// 答案比對：法文／西文以「字」為單位（忽略大小寫、重音符號、標點），日文以「讀音」逐字比對（漢字、假名寫法都算對）
// 用 LCS 算出相似度，並標出漏掉與多出的部分
import { esc } from './util.js';
import { L } from './langs.js';
import { RUBY, rubyHtml, segments, toHiragana } from './script.js';

// ---------- 數字 → 文字（語音辨識常把數字輸出成阿拉伯數字） ----------
const FR_UNITS = ['zero', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const FR_TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
function frNumber(n) {
  if (n <= 16) return FR_UNITS[n];
  if (n < 20) return `dix ${FR_UNITS[n - 10]}`;
  if (n < 70) {
    const t = Math.floor(n / 10);
    const u = n % 10;
    return u === 0 ? FR_TENS[t] : u === 1 ? `${FR_TENS[t]} et un` : `${FR_TENS[t]} ${FR_UNITS[u]}`;
  }
  if (n < 80) return n === 71 ? 'soixante et onze' : `soixante ${frNumber(n - 60)}`;
  if (n === 80) return 'quatre vingts';
  if (n < 100) return `quatre vingt ${frNumber(n - 80)}`;
  if (n === 100) return 'cent';
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const r = n % 100;
    return `${h > 1 ? FR_UNITS[h] + ' ' : ''}cent${r ? ' ' + frNumber(r) : h > 1 ? 's' : ''}`;
  }
  return String(n);
}

const ES_UNITS = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciseis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidos', 'veintitres', 'veinticuatro', 'veinticinco', 'veintiseis', 'veintisiete', 'veintiocho', 'veintinueve'];
const ES_TENS = { 3: 'treinta', 4: 'cuarenta', 5: 'cincuenta', 6: 'sesenta', 7: 'setenta', 8: 'ochenta', 9: 'noventa' };
const ES_HUNDREDS = { 1: 'ciento', 2: 'doscientos', 3: 'trescientos', 4: 'cuatrocientos', 5: 'quinientos', 6: 'seiscientos', 7: 'setecientos', 8: 'ochocientos', 9: 'novecientos' };
function esNumber(n) {
  if (n < 30) return ES_UNITS[n];
  if (n < 100) {
    const u = n % 10;
    return u ? `${ES_TENS[Math.floor(n / 10)]} y ${ES_UNITS[u]}` : ES_TENS[n / 10];
  }
  if (n === 100) return 'cien';
  if (n < 1000) {
    const r = n % 100;
    return `${ES_HUNDREDS[Math.floor(n / 100)]}${r ? ' ' + esNumber(r) : ''}`;
  }
  return String(n);
}

const numberWords = (n, lang) => (lang === 'fr' ? frNumber(n) : lang === 'es' ? esNumber(n) : String(n));

/** 冠詞 un/une、uno/una 視為同一字（語音辨識常輸出成 1） */
const ALIAS = {
  fr: { une: 'un', ok: 'okay', 'o.k': 'okay' },
  es: { una: 'un', uno: 'un', vale: 'vale', ok: 'okay' },
};

const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');

// ---------- 法文／西文：斷字 ----------
export function tokenizeLatin(text, lang = L.code) {
  const alias = ALIAS[lang] || {};
  return stripAccents(
    String(text)
      .normalize('NFKC')
      .toLowerCase()
      .replace(/œ/g, 'oe')
      .replace(/æ/g, 'ae'),
  )
    .replace(/[’‘`´']/g, ' ') // j'ai → j ai
    .replace(/\.\.\.|…/g, ' ')
    .replace(/(\d)[.,](\d)/g, '$1 $2') // 11,50 → 11 50
    .replace(/-/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((w) => (/^\d+$/.test(w) ? stripAccents(numberWords(Number(w), lang)).split(' ') : [w]))
    .map((w) => alias[w] || w);
}

// ---------- 日文：轉成讀音後逐字比對 ----------
const KANJI_NUM = { '〇': '0', '零': '0', '一': '1', '二': '2', '三': '3', '四': '4', '五': '5', '六': '6', '七': '7', '八': '8', '九': '9' };
const toDigits = (s) => s.replace(/[〇零一二三四五六七八九]/g, (c) => KANJI_NUM[c]);
const JA_SKIP = /[\s、。，．,.!！?？「」『』（）()・…〜~：:；;"'“”‘’-]/;

/** 把文字切成小片：能對到「讀音字典」的詞整段換成讀音，其餘逐字（片假名轉平假名） */
function jaPieces(text, dict) {
  const src = String(text).normalize('NFKC');
  const pieces = [];
  let i = 0;
  while (i < src.length) {
    let hit = null;
    for (const [surface, read] of dict) {
      if (src.startsWith(surface, i)) {
        hit = [surface, read];
        break;
      }
    }
    if (hit) {
      pieces.push({ orig: hit[0], norm: hit[1] });
      i += hit[0].length;
      continue;
    }
    const c = src[i];
    pieces.push({ orig: c, norm: JA_SKIP.test(c) ? '' : toHiragana(c).toLowerCase() });
    i += 1;
  }
  return pieces;
}

/** 從目標句的 {漢字|かな} 建立讀音字典（含數字的寫法變化），長的優先比對 */
function jaDict(target) {
  const map = new Map();
  let m;
  RUBY.lastIndex = 0;
  while ((m = RUBY.exec(target))) {
    const surface = m[1].normalize('NFKC');
    const read = toHiragana(m[2]);
    [surface, toDigits(surface)].forEach((s) => s && !map.has(s) && map.set(s, read));
  }
  return [...map.entries()].sort((a, b) => b[0].length - a[0].length);
}

/** 目標句的片段：有讀音的詞整段、其餘逐字 */
function jaTargetUnits(target) {
  const units = [];
  segments(target).forEach((g) => {
    if (g.r) units.push({ html: `<ruby>${esc(g.s)}<rt>${esc(g.r)}</rt></ruby>`, norm: toHiragana(g.r) });
    else [...g.s.normalize('NFKC')].forEach((c) => units.push({ html: esc(c), norm: JA_SKIP.test(c) ? '' : toHiragana(c).toLowerCase() }));
  });
  return units;
}

/** 把片段攤平成字元陣列，並記錄每個字元屬於哪個片段 */
function flatten(units) {
  const chars = [];
  const owner = [];
  units.forEach((u, ui) => {
    [...u.norm].forEach((c) => {
      chars.push(c);
      owner.push(ui);
    });
  });
  return { chars, owner };
}

export function tokenizeJa(text, target = text) {
  return flatten(jaPieces(String(text).replace(RUBY, '$1'), jaDict(target))).chars;
}

/** 目前語言的斷字（日文需要目標句當讀音字典） */
export function tokenize(text, target) {
  return L.script === 'ja' ? tokenizeJa(text, target ?? text) : tokenizeLatin(text);
}

function lcsMatches(a, b) {
  const n = a.length;
  const m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const hitA = new Array(n).fill(false);
  const hitB = new Array(m).fill(false);
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      hitA[i] = hitB[j] = true;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return { count: dp[0][0], hitA, hitB };
}

/** 目標句與回答之間有幾個單位對得上（用來挑語音辨識的最佳候選） */
export function matchCount(target, answer) {
  const a = tokenize(target, target);
  const b = tokenize(answer, target);
  return { count: lcsMatches(a, b).count, answerLen: b.length };
}

/** 以「顯示單位」比對：units = [{ html, norm }]，norm 拆成比對用的 token */
function compareUnits(tUnits, aUnits, split) {
  const t = { tokens: [], owner: [] };
  tUnits.forEach((u, ui) => split(u.norm).forEach((tok) => (t.tokens.push(tok), t.owner.push(ui))));
  const a = { tokens: [], owner: [] };
  aUnits.forEach((u, ui) => split(u.norm).forEach((tok) => (a.tokens.push(tok), a.owner.push(ui))));
  const { count, hitA, hitB } = lcsMatches(t.tokens, a.tokens);
  const total = t.tokens.length + a.tokens.length;
  const score = total ? (2 * count) / total : 0;
  const mark = (units, owner, hit, cls) => {
    const ok = units.map(() => true);
    owner.forEach((ui, k) => {
      if (!hit[k]) ok[ui] = false;
    });
    return units.map((u, ui) => (ok[ui] ? u.html : `<mark class="${cls}">${u.html}</mark>`));
  };
  return {
    score,
    target: mark(tUnits, t.owner, hitA, 'miss'),
    answer: mark(aUnits, a.owner, hitB, 'extra'),
  };
}

/**
 * 比對使用者答案與標準答案（target 是已代入名字、陰陽性的外文，日文含 {漢字|かな}）。
 * 回傳 { score: 0–1, targetHtml, answerHtml }，標準答案中沒說到的部分會被標示。
 */
export function compare(target, answer) {
  if (L.script === 'ja') {
    const r = compareUnits(
      jaTargetUnits(target),
      jaPieces(String(answer || ''), jaDict(target)).map((p) => ({ html: esc(p.orig), norm: p.norm })),
      (s) => [...s],
    );
    return { score: r.score, targetHtml: r.target.join(''), answerHtml: r.answer.join('') };
  }
  const words = (s) =>
    String(s || '')
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ html: esc(w), norm: w }));
  const r = compareUnits(words(target), words(answer), (w) => tokenizeLatin(w));
  return { score: r.score, targetHtml: r.target.join(' '), answerHtml: r.answer.join(' ') };
}

export function scoreLabel(score) {
  const [great, good, ok, low] = L.score;
  if (score >= 0.9) return { text: great, cls: 'great' };
  if (score >= 0.7) return { text: good, cls: 'good' };
  if (score >= 0.4) return { text: ok, cls: 'ok' };
  return { text: low, cls: 'low' };
}

/** 提示：法文／西文每個字只顯示第一個字母；日文每個詞塊只顯示第一個字 */
export function hint(text) {
  if (L.script === 'ja') {
    const chunks = [];
    segments(text).forEach((g) => {
      if (g.r) chunks.push({ head: g.s, len: g.s.length, kana: '' });
      else
        [...g.s].forEach((c) => {
          const last = chunks[chunks.length - 1];
          const kata = /[゠-ヿ]/.test(c);
          if (JA_SKIP.test(c)) chunks.push({ punct: c });
          else if (last && !last.punct && !(kata && !last.kata)) last.kana += c;
          else chunks.push({ head: c, len: 1, kana: '', kata });
        });
    });
    return chunks
      .map((c) => (c.punct ? c.punct : [...c.head][0] + '○'.repeat(c.len - 1 + [...c.kana].length)))
      .join(' ')
      .replace(/ ([、。！？])/g, '$1');
  }
  return String(text)
    .split(/\s+/)
    .map((w) => w.replace(/(\p{L})([\p{L}'’]*)/u, (_, first, rest) => first + rest.replace(/\p{L}/gu, '_')))
    .join(' ');
}

/** 由分數建議的評分等級 */
export function suggestedGrade(score) {
  if (score >= 0.95) return 3;
  if (score >= 0.75) return 2;
  if (score >= 0.5) return 1;
  return 0;
}

export { rubyHtml };
