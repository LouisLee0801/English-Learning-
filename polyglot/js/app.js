import { dayLog, lastLang, save, settings, subscribe, useLang } from './store.js';
import { minutes, todayStr } from './util.js';
import { LANGS, L, setLang } from './langs.js';
import { loadCourse } from './course.js';
import { stopSpeaking } from './speech.js';
import { setRerender } from './router.js';
import { renderHub } from './views/hub.js';
import { renderToday } from './views/today.js';
import { renderLessons } from './views/lessons.js';
import { renderLesson } from './views/lesson.js';
import { renderSounds } from './views/sounds.js';
import { renderReview, renderChallenge, renderRoleplayHub } from './views/practice.js';
import { renderNotebook } from './views/notebook.js';
import { renderHomework } from './views/homework.js';
import { renderProgress } from './views/progress.js';
import { renderSettings } from './views/settings.js';
import { renderGym } from './views/gym.js';
import { renderPack } from './views/pack.js';
import { renderMy20 } from './views/my20.js';
import { renderNumbers } from './views/numbers.js';
import { renderVocab } from './views/vocab.js';
import { renderCoach } from './views/coach.js';
import { renderListen } from './views/listen.js';
import { renderMilestones } from './views/milestones.js';
import { applyDisplay, setDisplayContext } from './display.js';

const ROUTES = {
  '': [renderToday, 'today'],
  lessons: [renderLessons, 'lessons'],
  lesson: [renderLesson, 'lessons'],
  sounds: [renderSounds, 'gym'],
  gym: [renderGym, 'gym'],
  pack: [renderPack, 'gym'],
  my20: [renderMy20, 'gym'],
  numbers: [renderNumbers, 'gym'],
  vocab: [renderVocab, 'gym'],
  coach: [renderCoach, 'gym'],
  listen: [renderListen, 'gym'],
  milestones: [renderMilestones, 'gym'],
  review: [renderReview, 'review'],
  challenge: [renderChallenge, 'review'],
  roleplay: [renderRoleplayHub, 'review'],
  notebook: [renderNotebook, 'notebook'],
  homework: [renderHomework, 'today'],
  progress: [renderProgress, 'progress'],
  settings: [renderSettings, 'settings'],
};

const main = document.getElementById('main');
let active = null; // 目前語言代碼；null = 還沒選
let onHub = false;
let routeToken = 0;

/** 切換語言：設定、學習紀錄、課程內容、配色 */
async function activate(lang) {
  if (active === lang) return;
  setLang(lang);
  useLang(lang);
  await loadCourse(lang);
  active = lang;
  document.documentElement.dataset.lang = lang;
  document.getElementById('brand-mark').textContent = L.flag;
  document.getElementById('brand-sub').textContent = `${L.native} · ${L.zh} · 每日 ${settings().dailyGoal} 分鐘`;
  document.title = `${L.zh} · Polyglot Society`;
}

function mark(nav) {
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === nav));
  document.querySelectorAll('[data-lang-link]').forEach((a) => a.classList.toggle('active', !onHub && a.dataset.langLink === active));
  document.body.classList.toggle('no-lang', !active);
}

async function route() {
  const token = ++routeToken;
  stopSpeaking();
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  let name = parts[0] || '';
  const view = document.createElement('div');
  view.className = 'view';
  try {
    if (LANGS[name]) {
      await activate(name);
      parts.shift();
      name = parts[0] || '';
    } else if (!active && name !== 'hub') {
      const last = lastLang();
      if (last && LANGS[last]) await activate(last);
      else name = 'hub';
    }
    if (token !== routeToken) return;
    setDisplayContext(null);
    if (active) applyDisplay(document.body);
    onHub = name === 'hub';
    const params = parts.slice(1).map(decodeURIComponent);
    if (onHub) {
      mark('');
      main.replaceChildren(view);
      renderHub(view);
    } else {
      const [render, nav] = ROUTES[name] || ROUTES[''];
      mark(nav);
      main.replaceChildren(view);
      render(view, params);
    }
  } catch (e) {
    console.error(e);
    main.replaceChildren(view);
    view.innerHTML = `<div class="card empty">頁面載入失敗：${e.message}<br><a href="#/hub">回語言選單</a></div>`;
  }
  window.scrollTo(0, 0);
  updateClock();
}

setRerender(route);
window.addEventListener('hashchange', route);

// ---------- 學習時間追蹤：頁面可見且 2 分鐘內有互動才計時（記在目前的語言） ----------
const TICK = 10;
let lastActive = Date.now();
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((ev) =>
  window.addEventListener(ev, () => (lastActive = Date.now()), { passive: true, capture: true }),
);
setInterval(() => {
  if (!active || onHub || document.visibilityState !== 'visible') return;
  const speaking = window.speechSynthesis?.speaking;
  if (Date.now() - lastActive > 120000 && !speaking) return;
  dayLog(todayStr()).seconds += TICK;
  save();
}, TICK * 1000);

const clock = document.getElementById('clock');
function updateClock() {
  if (!active) {
    clock.textContent = '選一個語言開始';
    clock.classList.remove('met');
    return;
  }
  const m = minutes(dayLog(todayStr()).seconds);
  const goal = settings().dailyGoal;
  clock.textContent = `${L.flag} 今日 ${m} / ${goal} 分`;
  clock.classList.toggle('met', m >= goal);
}
subscribe(() => {
  updateClock();
  if (active) applyDisplay(document.body);
});

route();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
