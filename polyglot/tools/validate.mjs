#!/usr/bin/env node
// 課程內容檢查：node polyglot/tools/validate.mjs <lang> <file...>
// 依檔名判斷種類：weekN.js（課程）、extras.js（第 1–4 週文法＋理解題）、toolkit.js、vocab.js、industry.js、trending/YYYY-Www.js
// 例：node polyglot/tools/validate.mjs ja polyglot/js/data/ja/week5.js
import { pathToFileURL } from 'node:url';
import { basename, resolve } from 'node:path';

const [lang, ...files] = process.argv.slice(2);
if (!['fr', 'es', 'ja'].includes(lang) || !files.length) {
  console.error('用法：node polyglot/tools/validate.mjs <fr|es|ja> <檔案...>');
  process.exit(2);
}

const KANJI = /[㐀-䶿一-鿿豈-﫿々〆]/;
const RUBY = /\{([^{}|]+)\|([^{}|]+)\}/g;
const errors = [];
const warn = [];
const err = (id, msg) => errors.push(`${id}: ${msg}`);
const str = (v) => typeof v === 'string' && v.trim().length > 0;
const SIMPLIFIED = /[简这说时们问请让会对东车门见语话钱买卖乐师电脑长马鸡发书]/;

/** 日文：所有漢字都要包在 {漢字|かな} 裡，讀音只能是平假名 */
function checkJa(id, field, text) {
  if (!str(text)) return err(id, `${field} 是空的`);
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
  if (!str(text)) return err(id, `${field} 是空的`);
  const rest = text.replace(/\{\{[^{}|]*\|[^{}|]*\}\}/g, '').replace(/\{name\}/g, '');
  if (/[{}|]/.test(rest)) err(id, `${field} 大括號語法錯誤（只能用 {name} 或 {{陽性|陰性}}）：${text}`);
  if (lang === 'es' && /\?/.test(text) && !/¿/.test(text)) err(id, `${field} 西文問句要有開頭的 ¿：${text}`);
  if (lang === 'es' && /!/.test(text) && !/¡/.test(text)) err(id, `${field} 西文驚嘆句要有開頭的 ¡：${text}`);
}

const checkTarget = lang === 'ja' ? checkJa : checkLatin;
const checkZh = (id, field, ...texts) => {
  if (lang !== 'ja' && SIMPLIFIED.test(JSON.stringify(texts))) warn.push(`${id}: ${field} 疑似有簡體字，請改用繁體（台灣用語）`);
};

/** [外文, 中文, 筆記] 形式的項目 */
function checkTriples(id, field, items, { min = 1, noteRequired = true } = {}) {
  if (!Array.isArray(items) || items.length < min) return err(id, `${field} 至少要 ${min} 項（目前 ${items?.length || 0}）`);
  items.forEach((p, i) => {
    if (!Array.isArray(p) || p.length < 2 || !str(p[0]) || !str(p[1]) || (noteRequired && !str(p[2])))
      return err(id, `${field}[${i}] 必須是 [外文, 中文${noteRequired ? ', 筆記' : ''}]`);
    checkTarget(id, `${field}[${i}]`, p[0]);
  });
}

// ---------- 課程 ----------
const TRACK = (w) => (w <= 2 ? 'travel' : w <= 4 ? 'business' : w <= 8 ? 'social' : 'industry');
const ES_LOCALE = (w) => (w <= 2 || (w >= 5 && w <= 8) ? 'es-ES' : 'es-MX');

function checkGrammar(id, g) {
  if (!g || typeof g !== 'object') return err(id, '缺少 grammar');
  for (const k of ['title', 'pattern', 'explain']) if (!str(g[k])) err(id, `grammar.${k} 缺少`);
  if (!Array.isArray(g.examples) || g.examples.length < 2 || g.examples.length > 4) err(id, 'grammar.examples 要 2–4 句 [外文, 中文]');
  (g.examples || []).forEach((x, i) => {
    if (!Array.isArray(x) || !str(x[0]) || !str(x[1])) return err(id, `grammar.examples[${i}] 必須是 [外文, 中文]`);
    checkTarget(id, `grammar.examples[${i}]`, x[0]);
  });
  if (!Array.isArray(g.drills) || g.drills.length < 5 || g.drills.length > 6) err(id, 'grammar.drills 要 5–6 題 [中文提示, 外文答案]');
  (g.drills || []).forEach((x, i) => {
    if (!Array.isArray(x) || !str(x[0]) || !str(x[1])) return err(id, `grammar.drills[${i}] 必須是 [中文提示, 外文答案]`);
    checkTarget(id, `grammar.drills[${i}]`, x[1]);
  });
}

function checkQuiz(id, quiz, week) {
  if (!Array.isArray(quiz) || quiz.length !== 3) return err(id, 'quiz 要剛好 3 題');
  quiz.forEach((q, i) => {
    if (!Array.isArray(q) || q.length !== 3 || !str(q[0]) || !Array.isArray(q[1]) || q[1].length < 3 || q[1].length > 4 || !q[1].every(str))
      return err(id, `quiz[${i}] 必須是 [問題, [3–4 個選項], 正確選項索引]`);
    if (!Number.isInteger(q[2]) || q[2] < 0 || q[2] >= q[1].length) err(id, `quiz[${i}] 正確選項索引超出範圍`);
    if (new Set(q[1]).size !== q[1].length) err(id, `quiz[${i}] 選項重複`);
    if (week >= 3) [q[0], ...q[1]].forEach((t, k) => checkTarget(id, `quiz[${i}]${k ? `選項${k}` : '問題'}`, t));
  });
}

function checkLesson(l, { seen, trending = false }) {
  const id = l.id || '(沒有 id)';
  if (!trending) {
    if (!/^w([1-9]|1[0-2])d[1-5]$/.test(l.id)) err(id, 'id 格式要是 w<週>d<天>，例如 w5d1（第 1–12 週）');
    if (l.id !== `w${l.week}d${l.day}`) err(id, `week/day（${l.week}/${l.day}）與 id 不一致`);
    if (l.track !== TRACK(l.week)) err(id, `第 ${l.week} 週的 track 必須是 ${TRACK(l.week)}`);
    if (lang === 'es' && l.locale !== ES_LOCALE(l.week)) err(id, `西文第 ${l.week} 週 locale 必須是 ${ES_LOCALE(l.week)}`);
  } else if (lang === 'es' && !['es-ES', 'es-MX'].includes(l.locale)) err(id, '西文熱門話題 locale 必須是 es-ES 或 es-MX');
  if (seen.has(l.id)) err(id, 'id 重複');
  seen.add(l.id);
  for (const k of ['title', 'titleZh', 'location', 'scene', 'goal', 'tip', 'homework']) if (!str(l[k])) err(id, `缺少 ${k}`);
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
    if (x[0] === 'You' && i > 0 && lines[i - 1][0] === 'You') warn.push(`${id}: lines[${i}] You 連續兩句`);
  });
  const phrases = l.phrases || [];
  if (phrases.length < 7 || phrases.length > 9) err(id, `phrases 要 7–9 個（目前 ${phrases.length}）`);
  checkTriples(id, 'phrases', phrases, { min: 7 });
  const accent = l.accent || [];
  if (accent.length < 2 || accent.length > 4) err(id, `accent 要 2–4 個（目前 ${accent.length}）`);
  checkTriples(id, 'accent', accent, { min: 2 });
  if (trending) {
    if (!str(l.topic)) err(id, '熱門話題要有 topic');
    if (!Array.isArray(l.sources) || !l.sources.length || !l.sources.every((s) => Array.isArray(s) && str(s[0]) && /^https:\/\//.test(s[1])))
      err(id, 'sources 至少 1 個 [標題, https://網址]');
  }
  if (l.week >= 5 || l.grammar) checkGrammar(id, l.grammar);
  if (l.week >= 5 || l.quiz) checkQuiz(id, l.quiz, typeof l.week === 'number' ? l.week : 5);
  checkZh(id, '中文欄位', l.titleZh, l.scene, l.goal, l.tip, l.homework, lines.map((x) => x[2]), phrases.map((p) => [p[1], p[2]]));
}

// ---------- 其他種類 ----------
function checkGroupsPack(id, pack, min) {
  if (!pack || !str(pack.title) || !str(pack.desc) || !Array.isArray(pack.groups)) return err(id, '必須有 title、desc、groups');
  let total = 0;
  pack.groups.forEach((g, gi) => {
    if (!str(g.title) || !Array.isArray(g.items)) return err(id, `groups[${gi}] 必須有 title、items`);
    total += g.items.length;
    checkTriples(id, `groups[${gi}](${g.title})`, g.items, { min: 3 });
  });
  if (total < min) err(id, `總共至少 ${min} 項（目前 ${total}）`);
  return total;
}

function checkToolkit(t) {
  checkGroupsPack('survival', t.survival, 36);
  checkGroupsPack('casual', t.casual, 24);
  if (!Array.isArray(t.my20) || t.my20.length !== 20) err('my20', '要剛好 20 題');
  (t.my20 || []).forEach((q, i) => {
    for (const k of ['q', 'zh', 'sample', 'sampleZh', 'tip']) if (!str(q[k])) err('my20', `[${i}] 缺少 ${k}`);
    checkTarget('my20', `[${i}].q`, q.q);
    checkTarget('my20', `[${i}].sample`, q.sample);
  });
  if (!Array.isArray(t.resources) || t.resources.length < 6) err('resources', '至少 6 個');
  (t.resources || []).forEach((r, i) => {
    for (const k of ['name', 'type', 'level', 'url', 'desc']) if (!str(r[k])) err('resources', `[${i}] 缺少 ${k}`);
    if (!/^https:\/\//.test(r.url || '')) err('resources', `[${i}] url 必須是 https://`);
  });
}

function checkVocab(list) {
  const LEVELS = lang === 'ja' ? ['N5', 'N4', 'N3'] : ['A1', 'A2', 'B1'];
  if (!Array.isArray(list) || list.length < 1800) err('vocab', `至少 1,800 詞（目前 ${list?.length || 0}）`);
  const seenWords = new Set();
  (list || []).forEach((v, i) => {
    if (!Array.isArray(v) || v.length < 3 || !str(v[0]) || !str(v[1])) return err('vocab', `[${i}] 必須是 [外文, 中文, 等級]`);
    if (!LEVELS.includes(v[2])) err('vocab', `[${i}] 等級必須是 ${LEVELS.join('/')}：${v[0]}`);
    const key = v[0].toLowerCase();
    if (seenWords.has(key)) warn.push(`vocab: 重複的詞 ${v[0]}`);
    seenWords.add(key);
    checkTarget('vocab', `[${i}]`, v[0]);
  });
}

const seen = new Set();
let count = 0;

for (const f of files) {
  let mod;
  try {
    mod = await import(pathToFileURL(resolve(f)).href);
  } catch (e) {
    errors.push(`${f}: 無法載入（語法錯誤？）${e.message}`);
    continue;
  }
  const data = mod.default;
  const name = basename(f);
  if (/^week\d+\.js$/.test(name)) {
    if (!Array.isArray(data)) {
      errors.push(`${f}: default export 必須是陣列`);
      continue;
    }
    data.forEach((l) => checkLesson(l, { seen }));
    count += data.length;
  } else if (name === 'extras.js') {
    const ids = Object.keys(data || {});
    if (ids.length !== 20) err('extras', `要涵蓋 w1d1–w4d5 共 20 堂（目前 ${ids.length}）`);
    for (const id of ids) {
      if (!/^w[1-4]d[1-5]$/.test(id)) err(id, 'extras 只放第 1–4 週');
      checkGrammar(id, data[id].grammar);
      checkQuiz(id, data[id].quiz, Number(id[1]));
    }
    count += ids.length;
  } else if (name === 'toolkit.js') {
    checkToolkit(data || {});
    count += 1;
  } else if (name === 'vocab.js') {
    checkVocab(data);
    count += data?.length || 0;
  } else if (name === 'industry.js') {
    count += checkGroupsPack('industry', data, 180) || 0;
  } else if (/^\d{4}-W\d{2}\.js$/.test(name)) {
    if (!/^\d{4}-W\d{2}$/.test(data?.id || '') || !/^\d{4}-\d{2}-\d{2}$/.test(data?.publishedAt || '') || !str(data?.title))
      err(name, '必須有 id（YYYY-Www）、publishedAt（YYYY-MM-DD，該週週一）、title');
    if (!Array.isArray(data?.lessons) || data.lessons.length < 3) err(name, '至少 3 堂課');
    (data?.lessons || []).forEach((l) => checkLesson(l, { seen, trending: true }));
    count += data?.lessons?.length || 0;
  } else {
    errors.push(`${f}: 不認得的檔名`);
  }
}

warn.slice(0, 40).forEach((w) => console.warn('⚠️ ', w));
if (warn.length > 40) console.warn(`⚠️  …另有 ${warn.length - 40} 個警告`);
if (errors.length) {
  errors.slice(0, 80).forEach((e) => console.error('❌', e));
  console.error(`\n${errors.length} 個錯誤`);
  process.exit(1);
}
console.log(`✅ 通過檢查（${lang}，${count} 項）`);
