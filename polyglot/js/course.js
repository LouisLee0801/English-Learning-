// 目前語言的課程內容（切換語言時重新載入；匯出的是 live binding）
import { L } from './langs.js';

export const TRACKS = {
  travel: { label: '旅行', en: 'Travel' },
  business: { label: '商務', en: 'Business' },
  social: { label: '生活與觀點', en: 'Life & Opinions' },
  industry: { label: '產業深聊', en: 'Industry Talk' },
  trending: { label: '熱門話題', en: 'Hot Topics' },
};

export let WEEKS = [];
export let LESSONS = [];
export let HOT_WEEKS = [];
export let HOT_LESSONS = [];
export let ALL_LESSONS = [];
export let TOPICS = {};
export let SOUNDS = null;
/** 工具箱（對話續航包、真人口語、我的 20 題、聽力資源）、核心詞彙、產業詞彙 */
export let TOOLKIT = null;
export let VOCAB = [];
export let INDUSTRY = null;
let byId = new Map();
let loadedLang = null;

function normalize(raw, locale, extra = {}) {
  return {
    ...extra,
    ...raw,
    locale: raw.locale || locale,
    lines: raw.lines.map(([speaker, text, zh], i) => ({ id: `${raw.id}-L${i}`, speaker, text, zh, you: speaker === 'You' })),
    phrases: raw.phrases.map(([text, zh, note], i) => ({ id: `${raw.id}-P${i}`, text, zh, note })),
    accent: raw.accent.map(([word, sound, note]) => ({ word, sound, note })),
    sources: (raw.sources || []).map(([title, url]) => ({ title, url })),
  };
}

/** 套用一個語言的課程資料（index.js 的 default export） */
export function setCourse(data, lang = L.code) {
  const locale = data.locale || L.locale;
  WEEKS = data.weeks;
  TOPICS = data.topics || {};
  SOUNDS = data.sounds || null;
  TOOLKIT = data.toolkit || null;
  INDUSTRY = data.industry || null;
  VOCAB = (data.vocab || []).map(([text, zh, level], i) => ({ id: `v:${text}`, text, zh, level, rank: i }));
  const extras = data.extras || {};
  LESSONS = data.lessons.map((l) => normalize(l, locale, extras[l.id]));
  HOT_WEEKS = [...(data.trending || [])].sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
  HOT_LESSONS = HOT_WEEKS.flatMap((w) =>
    w.lessons.map((l, i) =>
      normalize({ ...l, track: 'trending', hotWeek: w.id, publishedAt: w.publishedAt, week: w.id, day: i + 1 }, locale),
    ),
  );
  ALL_LESSONS = [...LESSONS, ...HOT_LESSONS];
  byId = new Map(ALL_LESSONS.map((l) => [l.id, l]));
  loadedLang = lang;
}

export async function loadCourse(lang) {
  if (loadedLang === lang) return;
  const mod = await import(`./data/${lang}/index.js`);
  setCourse(mod.default, lang);
}

export const getLesson = (id) => byId.get(id);

/** Toko 練習題：你的台詞（附上一句對方的話當情境）+ 本課片語 */
export function tokoItems(lesson) {
  const items = [];
  lesson.lines.forEach((line, i) => {
    if (!line.you) return;
    const prev = lesson.lines[i - 1];
    items.push({
      id: line.id,
      text: line.text,
      zh: line.zh,
      lessonId: lesson.id,
      locale: lesson.locale,
      context: prev && !prev.you ? { speaker: prev.speaker, text: prev.text, zh: prev.zh, gender: speakerGender(lesson, prev.speaker) } : null,
    });
  });
  lesson.phrases.forEach((p) =>
    items.push({ id: p.id, text: p.text, zh: p.zh, note: p.note, lessonId: lesson.id, locale: lesson.locale, phrase: true }),
  );
  return items;
}

export function speakerGender(lesson, speaker) {
  return lesson.cast?.[speaker] || 'f';
}

/** 課程標籤，例如「Week 1 · Day 2」 */
export function lessonLabel(l) {
  if (l.track === 'trending') return `Hot Topics ${l.hotWeek} · ${TOPICS[l.topic]?.emoji || ''} ${TOPICS[l.topic]?.label || ''}`;
  return `Week ${l.week} · Day ${l.day}`;
}
