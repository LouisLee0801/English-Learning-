import { esc, todayStr, toast } from '../util.js';
import { exportData, importData, resetAll, settings, update } from '../store.js';
import { genderOf, onVoices, speak, langVoices, canSpeak, canRecognize } from '../speech.js';
import { L } from '../langs.js';
import { rerender } from '../router.js';
import { aiConfig, saveAiConfig, MODELS } from '../ai.js';

export function renderSettings(root) {
  const s = settings();

  const voiceOptions = (gender, selected) => {
    const list = langVoices();
    const sorted = [...list.filter((v) => genderOf(v) === gender), ...list.filter((v) => genderOf(v) !== gender)];
    return `<option value="">自動選擇最佳${L.zh}${gender === 'f' ? '女聲' : '男聲'}</option>${sorted
      .map(
        (v) =>
          `<option value="${esc(v.name)}" ${v.name === selected ? 'selected' : ''}>${esc(v.name)}（${esc(v.lang)}${genderOf(v) === '?' ? '' : genderOf(v) === 'f' ? '・女' : '・男'}）</option>`,
      )
      .join('')}`;
  };

  root.innerHTML = `
    <h1 class="page-title">${L.flag} 設定 <small>${L.zh}（每個語言各自一份設定與紀錄）</small></h1>

    <section class="card form">
      <h2 class="chart-title">個人</h2>
      <label>你在${L.zh}對話中的名字${L.script === 'ja' ? '（建議用片假名，例：リー、アレックス）' : ''}<input name="name" lang="${L.code}" value="${esc(s.name)}" maxlength="24"></label>
      <label>你的性別（決定「你」的台詞語音${L.gendered ? '，以及陰陽性變化' : ''}）
        <select name="youGender"><option value="f" ${s.youGender === 'f' ? 'selected' : ''}>女性</option><option value="m" ${s.youGender === 'm' ? 'selected' : ''}>男性</option></select>
      </label>
      ${L.hintGender ? `<p class="muted small">${esc(L.hintGender)}</p>` : ''}
      <label>課表開始日（之前只能預覽）<input type="date" name="startDate" value="${esc(s.startDate || '')}"></label>
      <label>每日學習目標
        <select name="dailyGoal">${[10, 15, 20, 30, 45, 60].map((m) => `<option value="${m}" ${m === s.dailyGoal ? 'selected' : ''}>${m} 分鐘</option>`).join('')}</select>
      </label>
    </section>

    <section class="card form">
      <h2 class="chart-title">學習輔助（逐步拿掉）</h2>
      <label>中文翻譯
        <select name="showZh">
          <option value="auto" ${s.showZh === 'auto' ? 'selected' : ''}>自動（第 1–2 週顯示，第 3 週起預設隱藏）</option>
          <option value="on" ${s.showZh === 'on' ? 'selected' : ''}>一律顯示</option>
          <option value="off" ${s.showZh === 'off' ? 'selected' : ''}>一律隱藏</option>
        </select>
      </label>
      ${
        L.script === 'ja'
          ? `<label>漢字讀音（ふりがな）
        <select name="furigana">
          <option value="auto" ${s.furigana === 'auto' ? 'selected' : ''}>自動（已熟悉的詞隱藏讀音，滑過顯示）</option>
          <option value="all" ${s.furigana === 'all' ? 'selected' : ''}>全部顯示</option>
          <option value="none" ${s.furigana === 'none' ? 'selected' : ''}>全部隱藏</option>
        </select>
      </label>`
          : ''
      }
      <label>每天自動加入核心新詞（在暖身複習練）
        <select name="dailyNew">${[0, 5, 10, 15, 20, 30].map((n) => `<option value="${n}" ${n === Number(s.dailyNew) ? 'selected' : ''}>${n ? `${n} 個` : '關閉'}</option>`).join('')}</select>
      </label>
      <p class="muted small">課堂上的「顯示中文／顯示讀音」開關只影響當下那一頁。</p>
    </section>

    <section class="card form" data-ai-section>
      <h2 class="chart-title">AI 對話夥伴（三個語言共用）</h2>
      <p class="muted small">使用你自己的 Anthropic API key（<a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener noreferrer">在這裡建立</a>）。key 只存在這台裝置的瀏覽器，不會出現在備份檔；對話費用由這把 key 的帳戶支付。</p>
      <label>API key<input type="password" data-aikey autocomplete="off" placeholder="${aiConfig().apiKey ? '已設定（輸入新的 key 可更換）' : 'sk-ant-…'}"></label>
      <label>模型<select data-aimodel>${MODELS.map((m) => `<option value="${m.id}" ${m.id === aiConfig().model ? 'selected' : ''}>${m.label}</option>`).join('')}</select></label>
      <div class="btn-row"><button class="btn" data-act="aisave">儲存</button>${aiConfig().apiKey ? '<button class="btn danger" data-act="aidel">刪除 API key</button>' : ''}</div>
    </section>

    <section class="card form">
      <h2 class="chart-title">${L.zh}發音</h2>
      ${!canSpeak ? '<div class="notice">此瀏覽器不支援語音合成，請改用 Chrome、Edge 或 Safari。</div>' : ''}
      <p class="muted small">語音來自你的裝置。${L.voiceHelp}</p>
      <div data-novoice></div>
      <label>女性角色語音<select name="voiceF">${voiceOptions('f', s.voiceF)}</select></label>
      <label>男性角色語音<select name="voiceM">${voiceOptions('m', s.voiceM)}</select></label>
      <label>語速 <span data-rate-val>${s.rate.toFixed(2)}×</span>
        <input type="range" name="rate" min="0.6" max="1.3" step="0.05" value="${s.rate}">
      </label>
      <div class="btn-row">
        <button class="btn" data-test="f">試聽女聲</button>
        <button class="btn" data-test="m">試聽男聲</button>
      </div>
      <label>跟讀時同時錄下我的聲音（可回放對照）
        <select name="recordVoice">
          <option value="auto" ${(s.recordVoice || 'auto') === 'auto' ? 'selected' : ''}>自動（iPhone／iPad 關閉，其他開啟）</option>
          <option value="on" ${s.recordVoice === 'on' ? 'selected' : ''}>開啟</option>
          <option value="off" ${s.recordVoice === 'off' ? 'selected' : ''}>關閉（辨識最準）</option>
        </select>
      </label>
      <p class="muted small">收音技巧：說話時離麥克風 15–30 公分、找安靜的地方；戴有麥克風的耳機效果最好。辨識不準時，先把上方「同時錄音」關閉再試。</p>
      <p class="muted small">${L.zh}語音辨識（開口說、跟讀）：${canRecognize ? '✅ 此瀏覽器支援' : '⚠️ 此瀏覽器不支援，請改用 Chrome、Edge 或 Safari，或用打字作答'}</p>
    </section>

    <section class="card form">
      <h2 class="chart-title">資料備份</h2>
      <p class="muted small">學習紀錄只存在這台裝置的瀏覽器裡，而且<b>每個語言分開存</b>。換裝置或清除瀏覽資料前，記得在每個語言各匯出一次備份。</p>
      <div class="btn-row">
        <button class="btn" data-act="export">匯出${L.zh}備份（JSON）</button>
        <label class="btn file-btn">匯入${L.zh}備份<input type="file" accept="application/json,.json" data-act="import" hidden></label>
        <button class="btn danger" data-act="reset">清除${L.zh}所有紀錄</button>
      </div>
    </section>
  `;

  const noVoice = () => {
    const el = root.querySelector('[data-novoice]');
    if (el) el.innerHTML = canSpeak && !langVoices().length ? `<div class="notice">這台裝置目前沒有${L.zh}語音。請依上方說明下載${L.zh}聲音，或改用 Edge／Chrome。</div>` : '';
  };
  noVoice();

  root.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.act === 'import') {
      const file = el.files?.[0];
      if (!file) return;
      file.text().then((txt) => {
        try {
          importData(txt);
          toast('匯入成功');
          rerender();
        } catch (err) {
          toast('匯入失敗：' + err.message);
        }
      });
      return;
    }
    if (el.dataset.aimodel != null) {
      saveAiConfig({ model: el.value });
      toast('已儲存');
      return;
    }
    if (!el.name) return;
    update((st) => {
      const v = el.value;
      if (el.name === 'dailyGoal') st.settings.dailyGoal = Number(v);
      else if (el.name === 'rate') st.settings.rate = Number(v);
      else if (el.name === 'dailyNew') st.settings.dailyNew = Number(v);
      else if (el.name === 'name') st.settings.name = v.trim() || L.defaultName;
      else st.settings[el.name] = v;
    });
    toast('已儲存');
  });

  root.querySelector('[name="rate"]').addEventListener('input', (e) => {
    root.querySelector('[data-rate-val]').textContent = `${Number(e.target.value).toFixed(2)}×`;
  });

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.test) speak(L.sample, { gender: btn.dataset.test });
    else if (btn.dataset.act === 'aisave') {
      const key = root.querySelector('[data-aikey]').value.trim();
      if (key && !/^sk-ant-/.test(key)) return toast('API key 應該以 sk-ant- 開頭');
      saveAiConfig({ ...(key ? { apiKey: key } : {}), model: root.querySelector('[data-aimodel]').value });
      toast('已儲存在這台裝置');
      rerender();
    } else if (btn.dataset.act === 'aidel') {
      saveAiConfig({ apiKey: '' });
      toast('已刪除 API key');
      rerender();
    }
    else if (btn.dataset.act === 'export') {
      const blob = new Blob([exportData()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `polyglot-${L.code}-${todayStr()}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } else if (btn.dataset.act === 'reset') {
      if (confirm(`確定要清除${L.zh}的所有學習紀錄嗎？此動作無法復原（建議先匯出備份）。`)) {
        resetAll();
        toast('已清除');
        rerender();
      }
    }
  });

  // 語音清單可能晚一點才載入
  const off = onVoices(() => {
    if (!root.isConnected) return off();
    const st = settings();
    root.querySelector('[name="voiceF"]').innerHTML = voiceOptions('f', st.voiceF);
    root.querySelector('[name="voiceM"]').innerHTML = voiceOptions('m', st.voiceM);
    noVoice();
  });
}
