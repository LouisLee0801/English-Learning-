# Polyglot Society：每週熱門話題（法・西・日）撰寫規範

每週替三個語言各新增一個檔案 `polyglot/js/data/<lang>/trending/YYYY-Www.js`（ISO 週次，以「下週一」所在週命名），每個語言 **3 堂課**，讓學習者能跟當地 20–40 歲的人聊當週正在發生的事。課程格式、語言規則（日文讀音、法西陰陽性、西文 ¿¡）一律依 [`CONTENT.md`](CONTENT.md)。

## 排課規則（程式已實作，見 `polyglot/js/plan.js`）

- 核心課進行中：**週二、週四**上熱門話題；核心課全部完成後，平日都上
- 只排入**發布後 21 天內**的熱門課；`publishedAt` 設為該週週一（YYYY-MM-DD），在那天之前不會出現在課表

## 題材

`topic` 必須是該語言 `index.js` 的 `topics` 之一：

| 語言 | topic |
|---|---|
| 🇫🇷 法文 | `sports` `food` `wine` `culture` `tech` `economy` `travel` `fashion` `pop` |
| 🇪🇸 西文 | `sports` `food` `culture` `music` `tech` `economy` `travel` `pop` |
| 🇯🇵 日文 | `sports` `food` `culture` `music` `tech` `economy` `travel` `seasons` `pop` |

- 每個語言 3 堂課要 3 個不同 topic，優先選前兩週沒出現過的。
- 每週三個語言合計**至少 1 堂 `economy` 或 `tech`**（學習者是供應鏈／科技業背景，產業話題最實用）。
- 西文：每週至少 1 堂西班牙、1 堂墨西哥（或拉丁美洲）話題；課程物件要標 `locale`（`es-ES`／`es-MX`）。

## 找題材

| 語言 | 建議來源 |
|---|---|
| 法文 | Le Monde、Le Figaro、Libération、franceinfo、L'Équipe、Les Echos；Reddit r/france |
| 西文 | El País、El Mundo、RTVE、Marca（西班牙）；El Universal、Milenio、El Financiero、El Economista（墨西哥）；Reddit r/spain、r/mexico |
| 日文 | NHK ニュース、NHK NEWS WEB EASY、日本経済新聞、朝日新聞、Yahoo!ニュース 的話題排行；Reddit r/japan |

Reddit 用 RSS 抓（`https://www.reddit.com/r/<sub>/top/.rss?t=week`，瀏覽器 User-Agent，`--retry 3 --retry-delay 8 --retry-all-errors`，每版之間間隔幾秒）；連不上就改用新聞網站。

## 事實查核（最重要）

1. 每個時事細節（賽事結果、日期、排行、新聞）都要用網路搜尋確認，至少 1 個可信來源（大型媒體、官方、產業媒體）。不用內容農場、預測市場頁、AI 彙整頁。
2. 查不到可靠來源的細節不要寫進台詞，改寫成個人感想式對話。
3. 每堂課 `sources` 至少 1 筆 `[標題, https 網址]`，且至少 1 個非 Reddit 來源。
4. 不引用歌詞或劇本台詞；投資話題不給買賣建議；不談政治立場與宗教。

## 程度與風格

- 程度 A2+～B1：You 的台詞法／西 ≤ 14 字、日文 ≤ 35 字元。
- 當地 20–40 歲朋友或同事之間的自然口語；流行語在 `phrases` 解釋，並標出正式說法。
- 每課：10–13 句對話（You ≥ 5 句，交錯）、7–9 個片語、2–3 個發音重點、1 則 Insider Tip、1 份作業。熱門話題課**不需要** `grammar`、`quiz`。
- 角色名字不要和核心課的固定角色重複。

## 檔案格式

```js
export default {
  id: '2026-W50',
  publishedAt: '2026-12-07',
  title: 'Actu de la semaine · 7–11 déc.',
  lessons: [
    {
      id: 'fr-h2026w50-1',   // <語言>-h<年>w<週>-<序號>
      topic: 'tech',
      title: '…', titleZh: '…', location: '…', scene: '…', goal: '…',
      cast: { Léa: 'f' },
      lines: [['Léa', '…', '…'], ['You', '…', '…']],
      phrases: [['…', '…', '…']],
      accent: [['…', '…', '…']],
      tip: '…', homework: '…',
      sources: [['標題', 'https://…']],
      // locale: 'es-MX',   // 只有西文需要
    },
  ],
};
```

接著在 `polyglot/js/data/<lang>/trending/index.js` 加上 import，並把新週次加進 `TRENDING_WEEKS`。

## 驗收

```bash
node polyglot/tools/validate.mjs fr polyglot/js/data/fr/trending/2026-W50.js
npm test
```
