// 西班牙文課程：第 1–2 週西班牙旅行（es-ES），第 3–4 週墨西哥商務（es-MX）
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
  locale: 'es-ES',
  weeks: [
    { week: 1, track: 'travel', title: 'Madrid a la española', titleZh: '旅行 I：西班牙吃喝與移動', desc: '咖啡館早餐、Tapas 酒吧、飯店入住、巴塞隆納地鐵、menú del día。', region: '🇪🇸 西班牙腔' },
    { week: 2, track: 'travel', title: 'La vida social', titleZh: '旅行 II：社交與週末', desc: '認識新朋友、Boqueria 市場、購物退稅、塞維亞家庭晚餐、佛朗明哥之夜。', region: '🇪🇸 西班牙腔' },
    { week: 3, track: 'business', title: 'Rumbo a Monterrey', titleZh: '商務 I：墨西哥會議前', desc: '機場接機、工廠初次見面、會前閒聊、約會議（ahorita 的真意）、商務午餐。', region: '🇲🇽 墨西哥腔' },
    { week: 4, track: 'business', title: 'En la junta', titleZh: '商務 II：會議中與會後', desc: '會議開場、報告交期與成本、談判、收尾追蹤、carne asada 道別。', region: '🇲🇽 墨西哥腔' },
    { week: 5, track: 'social', title: "Contar historias", titleZh: '生活 I：說經歷', desc: '週末、童年與家鄉、職涯、旅行出包、看醫生。', region: '🇪🇸 西班牙腔' },
    { week: 6, track: 'social', title: "Opinar", titleZh: '生活 II：喜好與意見', desc: '影集電影、tortilla 之爭、足球、馬德里 vs. 台北、工作與生活。', region: '🇪🇸 西班牙腔' },
    { week: 7, track: 'social', title: "Planes y consejos", titleZh: '社交 III：計畫、建議、情緒', desc: '未來計畫、給建議、抱怨與安慰、邀約與婉拒、科技與 AI 生活。', region: '🇪🇸 西班牙腔' },
    { week: 8, track: 'social', title: "Cultura y actualidad", titleZh: '文化與時事', desc: '節慶、台西職場差異、永續、介紹台灣、讀新聞聊時事。', region: '🇪🇸 西班牙腔' },
    { week: 9, track: 'industry', title: "Semiconductores", titleZh: '產業 I：半導體', desc: '晶圓代工、製程與良率、封測與 AI 晶片、哈利斯科參訪、人才與供應鏈。', region: '🇲🇽 墨西哥腔' },
    { week: 10, track: 'industry', title: "Servidores e IA", titleZh: '產業 II：AI 伺服器與近岸外包', desc: 'AI 需求、伺服器組裝、缺料與交期、物流關稅與 T-MEC、近岸外包。', region: '🇲🇽 墨西哥腔' },
    { week: 11, track: 'industry', title: "Finanzas", titleZh: '產業 III：財經與投資', desc: '財報、股市、匯率與利率、評估公司、投資理念與風險。', region: '🇲🇽 墨西哥腔' },
    { week: 12, track: 'industry', title: "Convencer", titleZh: '商務 IV：簡報、談判、辯論', desc: '簡報開場、Q&A、辯論與讓步、危機溝通、年度回顧。', region: '🇲🇽 墨西哥腔' },
  ],
  lessons: [...week1, ...week2, ...week3, ...week4, ...week5, ...week6, ...week7, ...week8, ...week9, ...week10, ...week11, ...week12],
  trending: TRENDING_WEEKS,
  topics: { sports: { label: '運動', emoji: '⚽' }, food: { label: '美食', emoji: '🍽️' }, culture: { label: '影視', emoji: '🎬' }, music: { label: '音樂', emoji: '🎧' }, tech: { label: '科技', emoji: '📱' }, economy: { label: '經濟與職場', emoji: '📈' }, travel: { label: '旅行', emoji: '✈️' }, pop: { label: '流行話題', emoji: '🔥' } },
  sounds,
  extras,
  industry,
  vocab,
  toolkit,
};
