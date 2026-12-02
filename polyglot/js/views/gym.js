// 練功房：課程以外的所有練習工具
import { esc } from '../util.js';
import { INDUSTRY, SOUNDS, TOOLKIT, VOCAB } from '../course.js';
import { getState } from '../store.js';
import { hasAi } from '../ai.js';
import { L } from '../langs.js';

const count = (pack) => pack?.groups?.reduce((s, g) => s + g.items.length, 0) || 0;

export function renderGym(root) {
  const st = getState();
  const vocabIn = VOCAB.filter((v) => st.notebook[v.id]).length;
  const my20 = Object.values(st.my20 || {}).filter((a) => a.text?.trim()).length;
  const cards = [
    { href: '#/pack/survival', icon: '🛟', title: '對話續航包', desc: '聽不懂、卡住、想延續話題時的救命句', meta: TOOLKIT ? `${count(TOOLKIT.survival)} 句` : '準備中', ready: !!TOOLKIT, tag: '最先練' },
    { href: '#/my20', icon: '🙋', title: '我的 20 題', desc: '初次見面一定會被問的 20 題，寫出你自己的版本並練熟', meta: TOOLKIT ? `已寫 ${my20} / 20` : '準備中', ready: !!TOOLKIT, tag: '最先練' },
    { href: '#/numbers', icon: '🔢', title: '數字反射', desc: '價格、百分比、時間、日期，聽到就寫、看到就說', meta: '無限出題', ready: true },
    { href: '#/pack/industry', icon: '🏭', title: '產業詞彙', desc: '半導體、AI 伺服器、供應鏈、財經的業界用語', meta: INDUSTRY ? `${count(INDUSTRY)} 詞` : '準備中', ready: !!INDUSTRY },
    { href: '#/coach', icon: '🤖', title: 'AI 對話夥伴', desc: '沒有劇本的自由對話，每回合幫你抓 1 個錯', meta: hasAi() ? '已設定' : '需要 API key', ready: true },
    { href: '#/vocab', icon: '📚', title: `核心 ${VOCAB.length >= 1500 ? Math.round(VOCAB.length / 100) * 100 : ''} 詞`, desc: '依使用頻率排序，每天自動加入新詞到複習', meta: VOCAB.length ? `已加入 ${vocabIn} / ${VOCAB.length}` : '準備中', ready: VOCAB.length > 0 },
    { href: '#/pack/casual', icon: '🗣️', title: '真人口語', desc: '課本不會教、但母語者天天說的縮略與口頭禪', meta: TOOLKIT ? `${count(TOOLKIT.casual)} 句` : '準備中', ready: !!TOOLKIT },
    { href: '#/listen', icon: '🎧', title: '真人語速聽力', desc: '精選分級 Podcast、YouTube 與簡易新聞，附使用方法', meta: TOOLKIT ? `${TOOLKIT.resources.length} 個來源` : '準備中', ready: !!TOOLKIT },
    { href: '#/milestones', icon: '🏁', title: '口說里程碑', desc: '每月錄一段 2 分鐘自我介紹，對照能力清單看進步', meta: `${(st.milestones || []).length} 段錄音`, ready: true },
    { href: '#/sounds', icon: '🔤', title: '發音入門', desc: SOUNDS?.desc || '關鍵音與節奏', meta: '', ready: !!SOUNDS },
  ];
  root.innerHTML = `
    <h1 class="page-title">${L.flag} 練功房 <small>課程以外，讓你「聊得下去」的工具</small></h1>
    <p class="lede">建議順序：對話續航包 → 我的 20 題 → 數字反射，接著每天用 AI 對話夥伴實戰 10 分鐘。</p>
    <div class="gym-grid">
      ${cards
        .map(
          (c) => `
        <a class="card gym-card ${c.ready ? '' : 'disabled'}" href="${c.ready ? c.href : '#/gym'}">
          <div class="gym-icon" aria-hidden="true">${c.icon}</div>
          <div class="gym-body">
            <div class="gym-title">${esc(c.title)} ${c.tag ? `<span class="next-badge">${c.tag}</span>` : ''}</div>
            <div class="muted small">${esc(c.desc)}</div>
            ${c.meta ? `<div class="gym-meta">${esc(c.meta)}</div>` : ''}
          </div>
        </a>`,
        )
        .join('')}
    </div>`;
}
