# Polyglot Society · 法・西・日

英文站 Small Talk Society 的多語版：同樣每天 30 分鐘、同樣的 Toko 模式（聽懂 → 跟讀 → 看中文說外語 → SRS 間隔複習），課程換成法文、西班牙文、日文。

## 結構

```
index.html              版面、語言切換
js/langs.js             三種語言的設定（語系、介面用語、預設名字）
js/store.js             學習紀錄（localStorage，每個語言一份）
js/course.js            目前語言的課程（動態載入 js/data/<lang>/index.js）
js/script.js            {name}、陰陽性 {{陽|陰}}、日文讀音 {漢字|かな}
js/text.js              答案比對：法西忽略重音與標點；日文轉成讀音逐字比對
js/speech.js            依課程語系挑選語音、語音辨識、錄音
js/plan.js / srs.js     每日課表、間隔重複（與英文站相同邏輯）
js/components/          對話、跟讀、Toko 練習、角色扮演
js/views/               各頁面（hub = 語言選單、sounds = 發音入門）
js/display.js           中文翻譯與日文讀音的自動淡出（鷹架）
js/ai.js                AI 對話夥伴（瀏覽器直接呼叫 Claude API，使用者自己的 key）
js/idb.js               口說里程碑的錄音檔（IndexedDB）
js/data/<lang>/         week1–12.js 課程、extras.js（第 1–4 週文法與理解題）、toolkit.js（續航包／口語／我的 20 題／聽力資源）、vocab.js（核心詞彙）、industry.js（產業詞彙）、sounds.js、trending/（每週熱門話題）
docs/CONTENT.md         課程撰寫規範（含第二階段 v2 的所有格式）
docs/HOT_TOPICS.md      每週熱門話題撰寫規範
tools/validate.mjs      課程內容檢查
```

## 新增或修改課程

1. 依 `docs/CONTENT.md` 的格式編輯 `js/data/<lang>/weekN.js`
2. 執行 `node polyglot/tools/validate.mjs <lang> polyglot/js/data/<lang>/weekN.js`
3. 執行 `npm test`（在 repo 根目錄）

每週熱門話題（Hot Topics）的排課邏輯已沿用英文站：在 `js/data/<lang>/index.js` 的 `trending` 與 `topics` 加入資料即可排進課表（週二、週四）。
