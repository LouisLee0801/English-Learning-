// 發音入門：零基礎先把關鍵音聽熟（日文附五十音表），每個例字都能播放
import { esc } from '../util.js';
import { SOUNDS } from '../course.js';
import { settings } from '../store.js';
import { speak } from '../speech.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';
import { bindToggles, displayToggles, tl } from '../components/dialogue.js';

// 五十音：[平假名, 羅馬拼音]，空字串代表表格空格
const GOJUON = [
  [['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o']],
  [['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko']],
  [['さ', 'sa'], ['し', 'shi'], ['す', 'su'], ['せ', 'se'], ['そ', 'so']],
  [['た', 'ta'], ['ち', 'chi'], ['つ', 'tsu'], ['て', 'te'], ['と', 'to']],
  [['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no']],
  [['は', 'ha'], ['ひ', 'hi'], ['ふ', 'fu'], ['へ', 'he'], ['ほ', 'ho']],
  [['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo']],
  [['や', 'ya'], ['', ''], ['ゆ', 'yu'], ['', ''], ['よ', 'yo']],
  [['ら', 'ra'], ['り', 'ri'], ['る', 'ru'], ['れ', 're'], ['ろ', 'ro']],
  [['わ', 'wa'], ['', ''], ['', ''], ['', ''], ['を', 'o (wo)']],
  [['ん', 'n'], ['', ''], ['', ''], ['', ''], ['', '']],
];
const DAKUON = [
  [['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go']],
  [['ざ', 'za'], ['じ', 'ji'], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo']],
  [['だ', 'da'], ['ぢ', 'ji'], ['づ', 'zu'], ['で', 'de'], ['ど', 'do']],
  [['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo']],
  [['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po']],
];
const YOON = [
  [['きゃ', 'kya'], ['きゅ', 'kyu'], ['きょ', 'kyo']],
  [['しゃ', 'sha'], ['しゅ', 'shu'], ['しょ', 'sho']],
  [['ちゃ', 'cha'], ['ちゅ', 'chu'], ['ちょ', 'cho']],
  [['にゃ', 'nya'], ['にゅ', 'nyu'], ['にょ', 'nyo']],
  [['ひゃ', 'hya'], ['ひゅ', 'hyu'], ['ひょ', 'hyo']],
  [['みゃ', 'mya'], ['みゅ', 'myu'], ['みょ', 'myo']],
  [['りゃ', 'rya'], ['りゅ', 'ryu'], ['りょ', 'ryo']],
  [['ぎゃ', 'gya'], ['ぎゅ', 'gyu'], ['ぎょ', 'gyo']],
  [['じゃ', 'ja'], ['じゅ', 'ju'], ['じょ', 'jo']],
  [['びゃ', 'bya'], ['びゅ', 'byu'], ['びょ', 'byo']],
  [['ぴゃ', 'pya'], ['ぴゅ', 'pyu'], ['ぴょ', 'pyo']],
];

const toKata = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

function kanaTable(rows, kata, cols) {
  return `<div class="kana-grid" style="--cols:${cols}">${rows
    .flat()
    .map(([k, r]) =>
      k
        ? `<button class="kana" data-say="${esc(kata ? toKata(k) : k)}" lang="ja"><b>${esc(kata ? toKata(k) : k)}</b><small>${esc(r)}</small></button>`
        : '<span class="kana empty"></span>',
    )
    .join('')}</div>`;
}

export function renderSounds(root) {
  if (!SOUNDS) {
    root.innerHTML = '<div class="card empty">這個語言還沒有發音入門。<a href="#/lessons">回課程地圖</a></div>';
    return;
  }
  let kata = false;
  const opt = { gender: settings().youGender };

  function kanaHtml() {
    return `
      <section class="card">
        <div class="kana-head">
          <h2 class="chart-title">五十音 <small>點一下就念給你聽</small></h2>
          <div class="chips"><button class="chip ${kata ? '' : 'active'}" data-kana="h">平假名 ひらがな</button><button class="chip ${kata ? 'active' : ''}" data-kana="k">片假名 カタカナ</button></div>
        </div>
        <p class="muted small">${kata ? '片假名用在外來語、外國人名（你的名字也會用片假名寫）：コーヒー、ホテル、アレックス。' : '平假名用在助詞、動詞變化與日常詞彙。先熟平假名，再學片假名。'}</p>
        <h3 class="kana-sub">清音</h3>${kanaTable(GOJUON, kata, 5)}
        <h3 class="kana-sub">濁音・半濁音</h3>${kanaTable(DAKUON, kata, 5)}
        <h3 class="kana-sub">拗音</h3>${kanaTable(YOON, kata, 3)}
      </section>`;
  }

  function render() {
    root.innerHTML = `
      <nav class="crumbs"><a href="#/lessons">課程地圖</a> / 發音入門</nav>
      <h1 class="page-title">${L.flag} ${esc(SOUNDS.title)}</h1>
      <p class="lede">${esc(SOUNDS.intro)}</p>
      ${L.script === 'ja' ? `<div class="toolbar">${displayToggles({ zh: false })}</div>` : ''}
      ${SOUNDS.kana ? `<div data-kana-host>${kanaHtml()}</div>` : ''}
      ${SOUNDS.groups
        .map(
          (g, gi) => `
        <section>
          <h2 class="section-title">${esc(g.title)}</h2>
          ${g.note ? `<p class="muted">${esc(g.note)}</p>` : ''}
          <div class="accent-list">
            ${g.items
              .map(
                (it, ii) => `
              <div class="accent card">
                <button class="icon-btn" data-item="${gi}-${ii}" title="播放">${icon.play}</button>
                <div>
                  <div class="accent-word">${tl(it.text)} <span class="sound">/${esc(it.sound)}/</span> <span class="muted small">${esc(it.zh)}</span></div>
                  <div class="note">${esc(it.note)}</div>
                </div>
              </div>`,
              )
              .join('')}
          </div>
        </section>`,
        )
        .join('')}
      <div class="complete-bar"><a class="btn primary big" href="#/lesson/w1d1">開始第一課 ${icon.arrow}</a></div>
    `;
    bindToggles(root);
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.say) speak(btn.dataset.say, { ...opt, rateMul: 0.8 });
    else if (btn.dataset.item) {
      const [gi, ii] = btn.dataset.item.split('-').map(Number);
      speak(SOUNDS.groups[gi].items[ii].text, { ...opt, rateMul: 0.85 });
    } else if (btn.dataset.kana) {
      kata = btn.dataset.kana === 'k';
      root.querySelector('[data-kana-host]').innerHTML = kanaHtml();
    }
  });

  render();
}
