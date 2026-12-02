// 顯示輔助（鷹架）：中文翻譯、日文讀音依程度自動淡出，課堂上可暫時切換
import { settings } from './store.js';
import { L } from './langs.js';

let week = null; // 目前課程的週次（不在課程頁時是 null）
const override = { zh: null, rt: null };

/** 每次換頁時設定情境，並清掉上一頁的暫時切換 */
export function setDisplayContext(w = null) {
  week = w;
  override.zh = null;
  override.rt = null;
}

/** 中文翻譯是否顯示：auto = 第 1–2 週顯示、第 3 週起預設隱藏 */
export function zhVisible() {
  if (override.zh != null) return override.zh;
  const m = settings().showZh;
  if (m === 'on') return true;
  if (m === 'off') return false;
  return !(typeof week === 'number' && week >= 3);
}

/** 日文讀音：auto = 熟悉的詞自動隱藏；all；none */
export function rtMode() {
  if (L.script !== 'ja') return 'all';
  return override.rt ?? (settings().furigana || 'auto');
}

export function applyDisplay(el = document.body) {
  el.classList.toggle('hide-zh', !zhVisible());
  el.classList.toggle('hide-rt', rtMode() === 'none');
  el.classList.toggle('rt-auto', rtMode() === 'auto');
}

/** 顯示切換開關（中文、日文讀音），只影響這一頁 */
export function displayToggles({ zh = true } = {}) {
  return `
    ${zh ? `<label class="switch"><input type="checkbox" data-toggle="zh" ${zhVisible() ? 'checked' : ''}><span>顯示中文</span></label>` : ''}
    ${L.script === 'ja' ? `<label class="switch"><input type="checkbox" data-toggle="rt" ${rtMode() !== 'none' ? 'checked' : ''}><span>顯示讀音${rtMode() === 'auto' ? '（熟悉的詞自動隱藏）' : ''}</span></label>` : ''}`;
}

export function bindToggles(root) {
  root.querySelectorAll('[data-toggle]').forEach((el) =>
    el.addEventListener('change', () => {
      if (el.dataset.toggle === 'zh') override.zh = el.checked;
      else override.rt = el.checked ? 'all' : 'none';
      applyDisplay(document.body);
    }),
  );
  applyDisplay(document.body);
}
