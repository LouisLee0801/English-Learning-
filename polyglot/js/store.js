// 學習資料存在瀏覽器 localStorage，每個語言各自一份；可在「設定」匯出 / 匯入備份
import { todayStr } from './util.js';
import { LANGS, L } from './langs.js';

const PREFIX = 'polyglot-society:v1:';
const LAST_KEY = 'polyglot-society:last';
const hasStorage = typeof localStorage !== 'undefined';

export const defaults = (lang = L.code) => ({
  version: 1,
  lang,
  createdAt: todayStr(),
  settings: {
    name: LANGS[lang]?.defaultName || 'Alex',
    dailyGoal: 30,
    rate: 0.9,
    voiceF: '',
    voiceM: '',
    youGender: 'f', // 「你」的性別：決定語音與法文、西文的陰陽性變化
    showZh: 'auto', // 中文翻譯：auto（第 1–2 週顯示、之後預設隱藏）／on／off
    furigana: 'auto', // 日文讀音：auto（熟悉的詞自動隱藏）／all／none
    dailyNew: 10, // 每天自動加入幾個核心新詞到複習（0 = 關閉）
    startDate: todayStr(), // 課表開始日；之前只能預覽
    recordVoice: 'auto', // 跟讀時是否同時錄音：auto / on / off
  },
  lessons: {}, // id -> { steps: {listen, shadow, toko, roleplay}, completedAt, best }
  days: {}, // 'YYYY-MM-DD' -> { seconds, plan, lessonId, toko, shadow, reviewed, roleplays }
  notebook: {}, // id -> { id, text, zh, note, source, auto, createdAt, srs, locale }
  homework: {}, // 'YYYY-MM-DD' -> { prompt, lessonId, text, done }
  my20: {}, // 題號 -> { text, corrected, updatedAt }
  milestones: [], // { id, date, seconds, transcript, words, uniq }
  cando: {}, // can-do 清單勾選：key -> 'YYYY-MM-DD'
});

let state = defaults();
let current = null; // 目前切換到的語言（還沒選語言時是 null）
const listeners = new Set();

function read(lang) {
  if (!hasStorage) return null;
  try {
    const raw = localStorage.getItem(PREFIX + lang);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn('無法讀取學習紀錄', e);
    return null;
  }
}

function merge(saved, lang) {
  const base = defaults(lang);
  const settings = { ...base.settings, ...(saved.settings || {}) };
  // v1 用布林值存顯示設定，轉成新的三段式
  if (typeof settings.showZh === 'boolean') settings.showZh = 'auto';
  if (typeof settings.furigana === 'boolean') settings.furigana = settings.furigana ? 'auto' : 'none';
  return { ...base, ...saved, lang, settings };
}

/** 切換到某個語言的學習紀錄 */
export function useLang(lang) {
  const saved = read(lang);
  state = saved ? merge(saved, lang) : defaults(lang);
  current = lang;
  if (hasStorage) {
    try {
      localStorage.setItem(LAST_KEY, lang);
    } catch {
      /* 無痕模式等情況：忽略 */
    }
  }
  listeners.forEach((fn) => fn(state));
}

/** 讀取某語言的紀錄但不切換（語言選單的統計用） */
export const peek = (lang) => (lang === current ? state : read(lang));

export function lastLang() {
  if (!hasStorage) return null;
  try {
    return localStorage.getItem(LAST_KEY);
  } catch {
    return null;
  }
}

export const getState = () => state;
export const settings = () => state.settings;

export function save() {
  if (hasStorage) {
    try {
      localStorage.setItem(PREFIX + state.lang, JSON.stringify(state));
    } catch (e) {
      console.warn('無法儲存學習紀錄', e);
    }
  }
  listeners.forEach((fn) => fn(state));
}

export function update(fn) {
  fn(state);
  save();
}

export const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export function dayLog(date = todayStr()) {
  if (!state.days[date]) {
    state.days[date] = { seconds: 0, plan: {}, toko: { tries: 0, good: 0 }, shadow: 0, reviewed: 0, roleplays: [] };
  }
  const d = state.days[date];
  d.plan ||= {};
  d.toko ||= { tries: 0, good: 0 };
  d.roleplays ||= [];
  return d;
}

export function lessonLog(id) {
  if (!state.lessons[id]) state.lessons[id] = { steps: {}, best: {} };
  state.lessons[id].best ||= {};
  return state.lessons[id];
}

export function exportData() {
  return JSON.stringify(state, null, 2);
}

export function importData(json) {
  const parsed = JSON.parse(json);
  if (!parsed || typeof parsed !== 'object' || !parsed.settings) throw new Error('檔案格式不正確');
  if (parsed.lang && parsed.lang !== state.lang) throw new Error(`這是${LANGS[parsed.lang]?.zh || parsed.lang}的備份，請切換到該語言再匯入`);
  state = merge(parsed, state.lang);
  save();
}

export function resetAll() {
  state = defaults(state.lang);
  save();
}

/** 測試用：直接替換 state（不寫入 localStorage） */
export function _setState(s) {
  state = merge(s, s.lang || L.code);
}
