// AI 對話夥伴：沒有劇本的自由對話，每回合指出 1 個錯誤並給 2 個可以接的話
import { esc, toast } from '../util.js';
import { LESSONS, getLesson } from '../course.js';
import { getState, settings, save } from '../store.js';
import { getPlan, addToNotebook } from '../plan.js';
import { speak, stopSpeaking } from '../speech.js';
import { show } from '../script.js';
import { L } from '../langs.js';
import { icon } from '../icons.js';
import { bindMic } from '../components/mic.js';
import { aiConfig, chatTurn, hasAi, saveAiConfig, MODELS, OPENING } from '../ai.js';

const SCENARIOS = [
  { key: 'free', label: '☕ 自由閒聊', desc: '認識新朋友：工作、興趣、旅行、生活' },
  { key: 'lesson', label: '🎬 延伸今日課程', desc: '用今天這課的情境和角色，演出劇本以外的對話' },
  { key: 'industry', label: '🏭 跟業界朋友聊', desc: '半導體、AI 伺服器、供應鏈、市場動態' },
  { key: 'meeting', label: '🤝 商務會議', desc: '和客戶或合作夥伴開會：進度、交期、價格' },
  { key: 'custom', label: '✏️ 自訂情境', desc: '自己描述場景與對方的角色' },
];

const PARTNER = {
  fr: { free: 'Camille, a friendly Parisian marketing manager in her 30s, chatting at an apéro', industry: 'Julien, a French supply-chain engineer who loves talking about semiconductors and AI hardware', meeting: 'Sophie Lefèvre, project manager at a French client, in a progress meeting' },
  es: { free: 'Lucía, a cheerful madrileña in her 30s, chatting over tapas', industry: 'Diego Ramírez, plant manager in Monterrey, talking shop about nearshoring, AI servers and semiconductors', meeting: 'Mariana Torres, supply-chain manager at a Mexican client, in a progress meeting' },
  ja: { free: '美咲, a friendly Tokyo office worker in her 30s, chatting casually but politely', industry: '鈴木さん, a young Japanese engineer at a partner company who loves talking about semiconductors and AI hardware (polite but relaxed)', meeting: '山本さん, project lead at a Japanese partner company, in a progress meeting (business keigo)' },
};

function autoLevel() {
  const done = LESSONS.filter((l) => getState().lessons[l.id]?.completedAt).length;
  return done < 10 ? 'A2' : done < 30 ? 'B1' : 'B2';
}

export function renderCoach(root) {
  let scenario = 'free';
  let custom = '';
  let level = autoLevel();
  let history = []; // 送給 API 的對話
  let turns = []; // 畫面上的對話：{ who: 'ai'|'me', text, ruby, zh, feedback }
  let suggestions = [];
  let busy = false;
  let started = false;
  const plan = getPlan();
  const todayLesson = plan.lessonId ? getLesson(plan.lessonId) : null;
  const locale = () => (scenario === 'lesson' && todayLesson ? todayLesson.locale : L.code === 'es' ? (['industry', 'meeting'].includes(scenario) ? 'es-MX' : 'es-ES') : L.locale);

  function scenarioText() {
    if (scenario === 'lesson' && todayLesson) {
      const cast = Object.keys(todayLesson.cast).join(', ');
      return `Continue the situation of today's lesson beyond its script. Setting: ${todayLesson.location}. Situation (in Chinese): ${todayLesson.scene} You play: ${cast}. Start from where the lesson's dialogue would naturally go next.`;
    }
    if (scenario === 'custom') return custom || 'A casual conversation.';
    return `You are ${PARTNER[L.code][scenario] || PARTNER[L.code].free}. The learner is a Taiwanese professional working in supply chain / tech.`;
  }

  function setupHtml() {
    const cfg = aiConfig();
    if (!hasAi())
      return `
      <section class="card form">
        <h2 class="chart-title">先設定你的 API key</h2>
        <p class="muted small">AI 對話夥伴使用 Anthropic 的 Claude。因為網站是公開分享的，每個人要用<b>自己的</b> API key：到 <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener noreferrer">Anthropic Console</a> 建立，貼在下面。key 只存在這台裝置的瀏覽器，不會上傳到其他地方；對話費用由這把 key 的帳戶支付。</p>
        <label>Anthropic API key<input type="password" data-key placeholder="sk-ant-…" autocomplete="off"></label>
        <label>模型<select data-model>${MODELS.map((m) => `<option value="${m.id}" ${m.id === cfg.model ? 'selected' : ''}>${m.label}</option>`).join('')}</select></label>
        <div class="btn-row"><button class="btn primary" data-savekey>儲存並開始</button></div>
      </section>`;
    return '';
  }

  function render() {
    root.innerHTML = `
      <nav class="crumbs"><a href="#/gym">練功房</a> / AI 對話夥伴</nav>
      <h1 class="page-title">${L.flag} AI 對話夥伴 <small>沒有劇本的真實對話</small></h1>
      <p class="lede">每回合 AI 會用${L.zh}回你、問一個追問，並指出你上一句最重要的 1 個錯誤。卡住時點下方的「可以這樣接」。</p>
      ${setupHtml()}
      ${hasAi() ? (started ? chatHtml() : pickerHtml()) : ''}`;
    bind();
  }

  function pickerHtml() {
    return `
      <section class="card">
        <h2 class="chart-title">選一個情境</h2>
        <div class="scenario-grid">
          ${SCENARIOS.filter((s) => s.key !== 'lesson' || todayLesson)
            .map(
              (s) => `<button class="scenario ${s.key === scenario ? 'active' : ''}" data-scn="${s.key}"><b>${s.label}</b><span class="muted small">${s.key === 'lesson' && todayLesson ? esc(todayLesson.titleZh) : esc(s.desc)}</span></button>`,
            )
            .join('')}
        </div>
        ${scenario === 'custom' ? `<label class="form">情境描述（中文或外文都可以）<textarea rows="3" data-custom placeholder="例：我在東京的家電量販店想買一台相機，店員一直推銷延長保固。">${esc(custom)}</textarea></label>` : ''}
        <div class="btn-row">
          <label class="inline">程度 <select data-level>${['A2', 'B1', 'B2'].map((l) => `<option ${l === level ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <button class="btn primary big" data-start>開始對話 ${icon.arrow}</button>
        </div>
        <p class="muted small">模型：${esc(MODELS.find((m) => m.id === aiConfig().model)?.label || aiConfig().model)}・可在「設定」更換或刪除 API key。</p>
      </section>`;
  }

  function chatHtml() {
    return `
      <div class="toolbar">
        <span class="pill">${esc(SCENARIOS.find((s) => s.key === scenario).label)} · ${level}</span>
        <button class="btn small ghost" data-restart>換情境／重新開始</button>
      </div>
      <div class="chat coach-chat">
        ${turns
          .map((t, i) =>
            t.who === 'ai'
              ? `<div class="bubble-row"><div class="bubble">
                  <div class="who">AI</div>
                  <div class="en" lang="${L.code}">${t.ruby ? show(t.ruby) : esc(t.text)}</div>
                  <div class="zh">${esc(t.zh)}</div>
                </div>
                <div class="bubble-tools">
                  <button class="icon-btn" data-say="${i}" title="播放">${icon.play}</button>
                  <button class="icon-btn star" data-save="${i}" title="收藏到單字本">${icon.star}</button>
                </div></div>`
              : `<div class="bubble-row me"><div class="bubble">
                  <div class="who">You</div>
                  <div class="en" lang="${L.code}">${esc(t.text)}</div>
                  ${
                    t.feedback && !t.feedback.ok
                      ? `<div class="feedback"><div class="label">更自然的說法</div><div lang="${L.code}">${show(t.feedback.corrected)}</div><div class="muted small">${esc(t.feedback.explanation_zh)}</div></div>`
                      : t.feedback?.explanation_zh
                        ? `<div class="feedback ok">👍 ${esc(t.feedback.explanation_zh)}</div>`
                        : ''
                  }
                </div></div>`,
          )
          .join('')}
        ${busy ? '<div class="rp-wait muted">AI 正在想⋯</div>' : ''}
      </div>
      ${
        suggestions.length && !busy
          ? `<div class="suggest"><span class="muted small">可以這樣接：</span>${suggestions
              .map((s, i) => `<button class="chip" data-sug="${i}" lang="${L.code}" title="${esc(s.zh)}">${show(s.text)}<small>${esc(s.zh)}</small></button>`)
              .join('')}</div>`
          : ''
      }
      <div class="card rp-turn">
        <textarea class="drill-input" rows="2" lang="${L.code}" data-input placeholder="用${L.zh}回覆（按「開口說」或打字，Enter 送出）" ${busy ? 'disabled' : ''}></textarea>
        <div class="btn-row">
          <button class="btn mic" data-mic ${busy ? 'disabled' : ''}></button>
          <button class="btn primary" data-send ${busy ? 'disabled' : ''}>送出 ${icon.arrow}</button>
        </div>
      </div>`;
  }

  async function turn(userText) {
    if (userText) {
      history.push({ role: 'user', content: userText });
      turns.push({ who: 'me', text: userText });
    }
    busy = true;
    suggestions = [];
    render();
    try {
      const r = await chatTurn({ scenario: scenarioText(), level, name: settings().name, locale: locale(), history });
      if (userText) turns[turns.length - 1].feedback = r.feedback;
      history.push({ role: 'assistant', content: r.reply });
      turns.push({ who: 'ai', text: r.reply, ruby: L.script === 'ja' ? r.reply_ruby : '', zh: r.reply_zh });
      suggestions = (r.suggestions || []).slice(0, 3);
      busy = false;
      render();
      speak(r.reply, { gender: 'f', locale: locale() });
      root.querySelector('.coach-chat .bubble-row:last-child')?.scrollIntoView({ block: 'end', behavior: 'smooth' });
    } catch (e) {
      busy = false;
      if (userText) {
        history.pop();
        turns.pop();
      }
      render();
      toast(e.message);
      if (userText) {
        const input = root.querySelector('[data-input]');
        if (input) input.value = userText;
      }
    }
  }

  function bind() {
    root.querySelector('[data-savekey]')?.addEventListener('click', () => {
      const key = root.querySelector('[data-key]').value.trim();
      if (!/^sk-ant-/.test(key)) return toast('API key 應該以 sk-ant- 開頭');
      saveAiConfig({ apiKey: key, model: root.querySelector('[data-model]').value });
      toast('已儲存在這台裝置');
      render();
    });
    root.querySelectorAll('[data-scn]').forEach((b) =>
      b.addEventListener('click', () => {
        scenario = b.dataset.scn;
        render();
      }),
    );
    root.querySelector('[data-custom]')?.addEventListener('input', (e) => (custom = e.target.value));
    root.querySelector('[data-level]')?.addEventListener('change', (e) => (level = e.target.value));
    root.querySelector('[data-start]')?.addEventListener('click', () => {
      started = true;
      history = [OPENING];
      turns = [];
      turn('');
    });
    root.querySelector('[data-restart]')?.addEventListener('click', () => {
      stopSpeaking();
      started = false;
      render();
    });
    const input = root.querySelector('[data-input]');
    const send = () => {
      const text = input.value.trim();
      if (text && !busy) turn(text);
    };
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        send();
      }
    });
    root.querySelector('[data-send]')?.addEventListener('click', send);
    const mic = root.querySelector('[data-mic]');
    if (mic && !busy)
      bindMic(mic, {
        locale: locale(),
        onInterim: (t) => (input.value = t),
        onResult: ({ text }) => {
          if (text) input.value = text;
          input.focus();
        },
      });
    root.querySelectorAll('[data-sug]').forEach((b) =>
      b.addEventListener('click', () => {
        const s = suggestions[Number(b.dataset.sug)];
        input.value = s.text.replace(/\{([^{}|]+)\|[^{}|]+\}/g, '$1');
        input.focus();
      }),
    );
    root.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => speak(turns[Number(b.dataset.say)].text, { gender: 'f', locale: locale() })));
    root.querySelectorAll('[data-save]').forEach((b) =>
      b.addEventListener('click', () => {
        const t = turns[Number(b.dataset.save)];
        const ok = addToNotebook({ id: `ai-${Date.now()}`, text: t.ruby || t.text, zh: t.zh, note: 'AI 對話夥伴', lessonId: 'ai', locale: locale() });
        save();
        b.classList.add('on');
        b.innerHTML = icon.starFill;
        toast(ok ? '已加入單字本 ⭐' : '已經在單字本裡了');
      }),
    );
  }

  render();
}
