// 真人語速聽力：精選分級資源＋每天 10 分鐘的用法
import { esc } from '../util.js';
import { TOOLKIT } from '../course.js';
import { L } from '../langs.js';

const TYPE = { podcast: '🎙️ Podcast', youtube: '▶️ YouTube', news: '📰 新聞', radio: '📻 廣播', app: '📱 App', website: '🌐 網站' };

export function renderListen(root) {
  const res = TOOLKIT?.resources || [];
  root.innerHTML = `
    <nav class="crumbs"><a href="#/gym">練功房</a> / 真人語速聽力</nav>
    <h1 class="page-title">${L.flag} 真人語速聽力 <small>從課本到真人的那一步</small></h1>
    <p class="lede">課程的語音是清楚的標準發音；真人說話更快、會連音、會省略。每天 10 分鐘聽「稍微聽得懂」的真實內容，是最有效的補強。</p>

    <section class="card">
      <h2 class="chart-title">每天 10 分鐘的用法</h2>
      <ol class="prep">
        <li><b>挑程度</b>：聽懂 60–80% 的內容最有效；完全聽不懂就換簡單一點的。</li>
        <li><b>先盲聽一遍</b>：不開字幕，只抓大意（誰、在說什麼、結論是什麼）。</li>
        <li><b>開${L.zh}字幕再聽</b>：對照剛才沒聽懂的地方，通常是連音和縮略。</li>
        <li><b>挑 30 秒跟讀</b>：模仿語速和語調，比讀課文更像真人。</li>
        <li><b>收 3 句</b>：把最實用的 3 句加進<a href="#/notebook">單字本</a>，交給間隔複習。</li>
      </ol>
      <p class="muted small">搭配「<a href="#/pack/casual">真人口語</a>」先認識常見的縮略與口頭禪，會聽懂得更快。</p>
    </section>

    <h2 class="section-title">精選資源 <small>${res.length} 個</small></h2>
    ${
      res.length
        ? `<div class="gym-grid">${res
            .map(
              (r) => `
          <a class="card gym-card" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
            <div class="gym-body">
              <div class="gym-title">${esc(r.name)} <span class="badge level">${esc(r.level)}</span></div>
              <div class="gym-meta">${esc(TYPE[r.type] || r.type)}</div>
              <div class="muted small">${esc(r.desc)}</div>
            </div>
          </a>`,
            )
            .join('')}</div>`
        : '<div class="card empty">資源清單準備中。</div>'
    }`;
}
