// 外文文字處理：{name}、陰陽性 {{陽|陰}}、日文讀音 {漢字|かな}
import { esc } from './util.js';
import { getState, settings, subscribe } from './store.js';
import { L } from './langs.js';

const GENDER = /\{\{([^{}|]*)\|([^{}|]*)\}\}/g;
export const RUBY = /\{([^{}|]+)\|([^{}|]+)\}/g;

/** 代入名字與陰陽性。gender：'f' / 'm'，預設用設定中的「你」 */
export function fill(text, { name, gender } = {}) {
  const s = settings();
  const g = gender || s.youGender || 'f';
  return String(text ?? '')
    .replace(GENDER, (_, m, f) => (g === 'm' ? m : f))
    .replaceAll('{name}', name || s.name || L.defaultName);
}

/** 拿掉讀音標記，只留表面文字（給語音合成、比對用） */
export const plain = (text) => String(text ?? '').replace(RUBY, '$1');

/** 片假名 → 平假名 */
export const toHiragana = (s) => String(s).replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

/** 日文讀音（全平假名） */
export const reading = (text) => toHiragana(String(text ?? '').replace(RUBY, '$2'));

/** 拆成片段：[{ s: 表面文字, r: 讀音或 null }] */
export function segments(text) {
  const out = [];
  let last = 0;
  const str = String(text ?? '');
  RUBY.lastIndex = 0;
  let m;
  while ((m = RUBY.exec(str))) {
    if (m.index > last) out.push({ s: str.slice(last, m.index), r: null });
    out.push({ s: m[1], r: m[2] });
    last = m.index + m[0].length;
  }
  if (last < str.length) out.push({ s: str.slice(last), r: null });
  return out;
}

// 熟悉的詞：單字本中間隔 ≥ 7 天的卡片裡出現過的漢字詞（讀音可自動淡出）
let knownDirty = true;
let knownSet = new Set();
subscribe(() => (knownDirty = true));
export function knownWords() {
  if (!knownDirty) return knownSet;
  knownSet = new Set();
  Object.values(getState().notebook || {}).forEach((c) => {
    if ((c.srs?.interval || 0) < 7) return;
    RUBY.lastIndex = 0;
    let m;
    while ((m = RUBY.exec(c.text || ''))) knownSet.add(m[1]);
  });
  knownDirty = false;
  return knownSet;
}

/** 日文 → <ruby> HTML（熟悉的詞加上 class="k"）；其他語言 → 跳脫後的文字 */
export function rubyHtml(text) {
  const known = L.script === 'ja' ? knownWords() : null;
  return segments(text)
    .map((g) => (g.r ? `<ruby${known?.has(g.s) ? ' class="k"' : ''}>${esc(g.s)}<rt>${esc(g.r)}</rt></ruby>` : esc(g.s)))
    .join('');
}

/** 顯示用：代入名字／陰陽性後，日文加上讀音 */
export function show(text, opts) {
  const t = fill(text, opts);
  return L.script === 'ja' ? rubyHtml(t) : esc(t);
}

/** 語音用：代入名字／陰陽性，去掉讀音標記與 ... */
export const say = (text, opts) => plain(fill(text, opts)).replace(/\.\.\.|…/g, ' ').replace(/\s+/g, ' ').trim();

/** 搜尋用的純文字（含日文讀音） */
export const searchable = (text) => `${plain(fill(text))} ${L.script === 'ja' ? reading(fill(text)) : ''}`.toLowerCase();
