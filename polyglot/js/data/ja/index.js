// 日文課程：4 週 20 堂（第 1–2 週東京・京都・大阪旅行、第 3–4 週日商會議與熊本工廠）
import week1 from './week1.js';
import week2 from './week2.js';
import week3 from './week3.js';
import week4 from './week4.js';
import week5 from './week5.js';
import week6 from './week6.js';
import week7 from './week7.js';
import week8 from './week8.js';
import week9 from './week9.js';
import week10 from './week10.js';
import week11 from './week11.js';
import week12 from './week12.js';
import sounds from './sounds.js';
import extras from './extras.js';
import vocab from './vocab.js';
import industry from './industry.js';
import toolkit from './toolkit.js';
import { TRENDING_WEEKS } from './trending/index.js';

export default {
  locale: 'ja-JP',
  weeks: [
    { week: 1, track: 'travel', title: '東京デビュー', titleZh: '旅行 I：東京吃喝與移動', desc: '咖啡店、拉麵券売機、飯店入住、車站轉乘、居酒屋。' },
    { week: 2, track: 'travel', title: '京都・大阪', titleZh: '旅行 II：社交與週末', desc: '自我介紹、京都旅館與溫泉、藥妝店免稅、到朋友家作客、大阪的夜。' },
    { week: 3, track: 'business', title: '会議の前に', titleZh: '商務 I：會議前', desc: '櫃台與名片交換、電梯寒暄、電話約時間、熊本工廠參訪、接待晚宴。' },
    { week: 4, track: 'business', title: '会議にて', titleZh: '商務 II：會議中與會後', desc: '會議開場、表達意見、交涉的潛台詞、總結與下一步、飲み会與道別。' },
    { week: 5, track: 'social', title: "経験を話す", titleZh: '生活 I：說經歷', desc: '週末、童年與家鄉、職涯、旅行出包、看醫生。' },
    { week: 6, track: 'social', title: "意見を言う", titleZh: '生活 II：喜好與意見', desc: '動畫日劇、拉麵派別、棒球、東京 vs. 台北、工作與生活平衡。' },
    { week: 7, track: 'social', title: "予定とアドバイス", titleZh: '社交 III：計畫、建議、情緒', desc: '未來計畫、給建議、抱怨與安慰、邀約與婉拒、科技與 AI 生活。' },
    { week: 8, track: 'social', title: "文化と時事", titleZh: '文化與時事', desc: '忘年会與お正月、台日職場差異、垃圾分類、介紹台灣、NHK 新聞。' },
    { week: 9, track: 'industry', title: "半導体", titleZh: '產業 I：半導體', desc: '晶圓代工、製程與良率、先進封裝、日本材料與設備、熊本與北海道。' },
    { week: 10, track: 'industry', title: "AIサーバー", titleZh: '產業 II：AI 伺服器與供應鏈', desc: 'AI 需求、伺服器 ODM、缺料與交期、物流關稅、供應鏈分散。' },
    { week: 11, track: 'industry', title: "金融と投資", titleZh: '產業 III：財經與投資', desc: '決算、日経平均、円安円高與利率、評估公司、投資理念與風險。' },
    { week: 12, track: 'industry', title: "プレゼンと交渉", titleZh: '商務 IV：簡報、談判、辯論', desc: '簡報開場、質疑応答、討論與讓步、危機溝通與お詫び、年度回顧。' },
  ],
  lessons: [...week1, ...week2, ...week3, ...week4, ...week5, ...week6, ...week7, ...week8, ...week9, ...week10, ...week11, ...week12],
  trending: TRENDING_WEEKS,
  topics: { sports: { label: '運動', emoji: '⚾' }, food: { label: '美食', emoji: '🍜' }, culture: { label: '動畫與日劇', emoji: '🎬' }, music: { label: '音樂', emoji: '🎧' }, tech: { label: '科技', emoji: '📱' }, economy: { label: '經濟與職場', emoji: '📈' }, travel: { label: '旅行', emoji: '✈️' }, seasons: { label: '季節與生活', emoji: '🌸' }, pop: { label: '流行話題', emoji: '🔥' } },
  sounds,
  extras,
  vocab,
  industry,
  toolkit,
};
