// 法文課程：4 週 20 堂（第 1–2 週旅行、第 3–4 週商務）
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
import industry from './industry.js';
import vocab from './vocab.js';
import toolkit from './toolkit.js';
import { TRENDING_WEEKS } from './trending/index.js';

export default {
  locale: 'fr-FR',
  weeks: [
    { week: 1, track: 'travel', title: 'Paris, premiers pas', titleZh: '旅行 I：巴黎吃喝與移動', desc: '咖啡館、麵包店、飯店入住、地鐵問路、小酒館晚餐。' },
    { week: 2, track: 'travel', title: 'La vie parisienne', titleZh: '旅行 II：社交與週末', desc: 'Apéro 自我介紹、市集與起司店、瑪黑區購物退稅、到朋友家作客、波爾多品酒。' },
    { week: 3, track: 'business', title: 'Avant la réunion', titleZh: '商務 I：會議前', desc: '上班第一天、咖啡機旁閒聊、約會議、VivaTech 展會交流、商務午餐。' },
    { week: 4, track: 'business', title: 'En réunion', titleZh: '商務 II：會議中與會後', desc: '會議開場、報告數據、談判、收尾與追蹤、Afterwork。' },
    { week: 5, track: 'social', title: "Raconter", titleZh: '生活 I：說經歷', desc: '週末、童年與家鄉、職涯、旅行出包、看醫生。' },
    { week: 6, track: 'social', title: "Donner son avis", titleZh: '生活 II：喜好與意見', desc: '影集電影、美食評價、運動、巴黎 vs. 台北、工作與生活平衡。' },
    { week: 7, track: 'social', title: "Projets et conseils", titleZh: '社交 III：計畫、建議、情緒', desc: '未來計畫、給建議、抱怨與安慰、邀約與婉拒、科技與 AI 生活。' },
    { week: 8, track: 'social', title: "Culture et actu", titleZh: '文化與時事', desc: '節慶、台法職場差異、永續、介紹台灣、讀新聞聊時事。' },
    { week: 9, track: 'industry', title: "Semi-conducteurs", titleZh: '產業 I：半導體', desc: '晶圓代工、製程與良率、先進封裝、格勒諾布爾參訪、供應鏈安全。' },
    { week: 10, track: 'industry', title: "Serveurs IA", titleZh: '產業 II：AI 伺服器與供應鏈', desc: 'AI 需求與資料中心、伺服器 ODM、缺料與交期、物流關稅、供應鏈分散。' },
    { week: 11, track: 'industry', title: "Finance", titleZh: '產業 III：財經與投資', desc: '財報、股市、匯率與利率、評估公司、投資理念與風險。' },
    { week: 12, track: 'industry', title: "Convaincre", titleZh: '商務 IV：簡報、談判、辯論', desc: '簡報開場、Q&A、辯論與讓步、危機溝通、年度回顧。' },
  ],
  lessons: [...week1, ...week2, ...week3, ...week4, ...week5, ...week6, ...week7, ...week8, ...week9, ...week10, ...week11, ...week12],
  trending: TRENDING_WEEKS,
  topics: { sports: { label: '運動', emoji: '⚽' }, food: { label: '美食', emoji: '🍽️' }, wine: { label: '葡萄酒', emoji: '🍷' }, culture: { label: '影視與音樂', emoji: '🎬' }, tech: { label: '科技', emoji: '📱' }, economy: { label: '經濟與職場', emoji: '📈' }, travel: { label: '旅行', emoji: '✈️' }, fashion: { label: '時尚與設計', emoji: '👗' }, pop: { label: '流行話題', emoji: '🔥' } },
  sounds,
  extras,
  industry,
  vocab,
  toolkit,
};
