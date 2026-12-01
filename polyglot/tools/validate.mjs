#!/usr/bin/env node
// 課程內容檢查：node polyglot/tools/validate.mjs <lang> <file...>
// 例：node polyglot/tools/validate.mjs ja polyglot/js/data/ja/week1.js
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const [lang, ...files] = process.argv.slice(2);
if (!['fr', 'es', 'ja'].includes(lang) || !files.length) {
  console.error('用法：node polyglot/tools/validate.mjs <fr|es|ja> <week 檔案...>');
  process.exit(2);
}

const KANJI = /[㐀-䶿一-鿿豈-﫿々〆]/;
const RUBY = /\{([^{}|]+)\|([^{}|]+)\}/g;
const errors = [];
const warn = [];
const err = (id, msg) => errors.push(`${id}: ${msg}`);

/** 日文：所有漢字都要包在 {漢字|かな} 裡，讀音只能是平假名 */
function checkJa(id, field, text) {
  if (/\{\{/.test(text)) err(id, `${field} 日文不使用 {{陽|陰}} 語法：${text}`);
  let m;
  RUBY.lastIndex = 0;
  while ((m = RUBY.exec(text))) {
    const [, surface, reading] = m;
    if (!KANJI.test(surface)) err(id, `${field} 注音區塊沒有漢字：{${surface}|${reading}}`);
    else if (!/^[㐀-䶿一-鿿豈-﫿々〆ヶヵ0-9０-９]+$/.test(surface))
      err(id, `${field} 注音區塊只放漢字（假名放在外面，以詞為單位）：{${surface}|${reading}}`);
    if (!/^[ぁ-ゖー]+$/.test(reading)) err(id, `${field} 讀音只能用平假名：{${surface}|${reading}}`);
  }
  const rest = text.replace(RUBY, '').replace(/\{name\}/g, '');
  if (/[{}|]/.test(rest)) err(id, `${field} 大括號或 | 不成對：${text}`);
  const bare = [...rest].filter((c) => KANJI.test(c));
  if (bare.length) err(id, `${field} 有漢字沒有標讀音（${bare.join('')}）：${text}`);
}

/** 法文／西文：只允許 {name} 與 {{陽性|陰性}} */
function checkLatin(id, field, text) {
  const rest = text.replace(/\{\{[^{}|]*\|[^{}|]*\}\}/g, '').replace(/\{name\}/g, '');
  if (/[{}|]/.test(rest)) err(id, `${field} 大括號語法錯誤（只能用 {name} 或 {{陽性|陰性}}）：${text}`);
  if (/\s[?!:;]/.test(text) && lang === 'es') warn.push(`${id}: ${field} 西文問號、驚嘆號前不空格：${text}`);
  if (lang === 'es' && /\?/.test(text) && !/¿/.test(text)) err(id, `${field} 西文問句要有開頭的 ¿：${text}`);
  if (lang === 'es' && /!/.test(text) && !/¡/.test(text)) err(id, `${field} 西文驚嘆句要有開頭的 ¡：${text}`);
}

const checkTarget = lang === 'ja' ? checkJa : checkLatin;
const str = (v) => typeof v === 'string' && v.trim().length > 0;
const seen = new Set();
let lessonCount = 0;

for (const f of files) {
  let mod;
  try {
    mod = await import(pathToFileURL(resolve(f)).href);
  } catch (e) {
    errors.push(`${f}: 無法載入（語法錯誤？）${e.message}`);
    continue;
  }
  const lessons = mod.default;
  if (!Array.isArray(lessons)) {
    errors.push(`${f}: default export 必須是陣列`);
    continue;
  }
  for (const l of lessons) {
    lessonCount++;
    const id = l.id || '(沒有 id)';
    if (!/^w[1-4]d[1-5]$/.test(l.id)) err(id, 'id 格式要是 w<週>d<天>，例如 w1d1');
    if (seen.has(l.id)) err(id, 'id 重複');
    seen.add(l.id);
    if (l.id !== `w${l.week}d${l.day}`) err(id, `week/day（${l.week}/${l.day}）與 id 不一致`);
    if (!['travel', 'business'].includes(l.track)) err(id, 'track 必須是 travel 或 business');
    if (l.track !== (l.week <= 2 ? 'travel' : 'business')) err(id, '第 1–2 週是 travel、第 3–4 週是 business');
    for (const k of ['title', 'titleZh', 'location', 'scene', 'goal', 'tip', 'homework']) if (!str(l[k])) err(id, `缺少 ${k}`);
    if (lang === 'es') {
      const want = l.week <= 2 ? 'es-ES' : 'es-MX';
      if (l.locale !== want) err(id, `西文第 ${l.week} 週 locale 必須是 ${want}`);
    }
    if (!l.cast || typeof l.cast !== 'object') err(id, '缺少 cast');
    else for (const [who, g] of Object.entries(l.cast)) if (!['f', 'm'].includes(g)) err(id, `cast.${who} 必須是 'f' 或 'm'`);
    if ('You' in (l.cast || {})) err(id, 'cast 不要放 You');

    const lines = l.lines || [];
    if (lines.length < 10 || lines.length > 15) err(id, `lines 要 10–15 句（目前 ${lines.length}）`);
    const you = lines.filter((x) => x[0] === 'You').length;
    if (you < 5) err(id, `You 的台詞至少 5 句（目前 ${you}）`);
    lines.forEach((x, i) => {
      if (!Array.isArray(x) || x.length !== 3 || !x.every(str)) return err(id, `lines[${i}] 必須是 [speaker, 外文, 中文]`);
      if (x[0] !== 'You' && !l.cast?.[x[0]]) err(id, `lines[${i}] 的 speaker「${x[0]}」不在 cast`);
      checkTarget(id, `lines[${i}]`, x[1]);
      if (x[0] === 'You' && i > 0 && lines[i - 1][0] === 'You') warn.push(`${id}: lines[${i}] You 連續兩句，Toko 練習時第二句沒有對方台詞當情境`);
    });

    const phrases = l.phrases || [];
    if (phrases.length < 7 || phrases.length > 9) err(id, `phrases 要 7–9 個（目前 ${phrases.length}）`);
    phrases.forEach((p, i) => {
      if (!Array.isArray(p) || p.length !== 3 || !p.every(str)) return err(id, `phrases[${i}] 必須是 [外文, 中文, 筆記]`);
      checkTarget(id, `phrases[${i}]`, p[0]);
    });

    const accent = l.accent || [];
    if (accent.length < 2 || accent.length > 4) err(id, `accent 要 2–4 個（目前 ${accent.length}）`);
    accent.forEach((a, i) => {
      if (!Array.isArray(a) || a.length !== 3 || !a.every(str)) return err(id, `accent[${i}] 必須是 [字詞, 念法, 說明]`);
      checkTarget(id, `accent[${i}]`, a[0]);
    });

    // 日文課的中文欄位常引用日文漢字（会、発、対…），只檢查法文、西文
    if (lang !== 'ja' && /[简这说时们问请让会对东车门见语话钱买卖乐师电脑长马鸡发书]/.test(JSON.stringify([l.titleZh, l.scene, l.goal, l.tip, l.homework, lines.map((x) => x[2]), phrases.map((p) => [p[1], p[2]])]))) {
      warn.push(`${id}: 中文疑似有簡體字，請改用繁體（台灣用語）`);
    }
  }
}

warn.forEach((w) => console.warn('⚠️ ', w));
if (errors.length) {
  errors.forEach((e) => console.error('❌', e));
  console.error(`\n${errors.length} 個錯誤`);
  process.exit(1);
}
console.log(`✅ ${lessonCount} 堂課通過檢查（${lang}）`);
