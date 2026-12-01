// 三種語言的設定：語系、介面用語、預設名字。L 是目前使用中的語言（live binding）
export const LANGS = {
  fr: {
    code: 'fr',
    zh: '法文',
    native: 'Français',
    flag: '🇫🇷',
    locale: 'fr-FR',
    brand: 'Paris, mon amour',
    tagline: '巴黎吃喝、社交到職場會議',
    accentTitle: '法式發音重點',
    accentEn: 'Sound French',
    defaultName: 'Alex',
    gendered: true,
    greet: (h) => (h >= 5 && h < 18 ? 'Bonjour' : 'Bonsoir'),
    score: ['Parfait ! 幾乎完美', 'Presque ! 很接近了', 'Pas mal 方向對了', 'Courage ! 再聽一次'],
    cheers: 'Santé !',
    wrap: 'C’est dans la boîte !',
    sample: 'Bonjour ! Enchanté de faire votre connaissance. Vous êtes à Paris pour le travail ?',
    voiceHelp:
      '最自然的法國腔：<b>Edge</b> 的 Microsoft Denise / Henri / Vivienne（Natural）；<b>Mac / iPhone</b> 到「設定 → 輔助使用 → 朗讀內容 → 聲音 → 法文（法國）」下載 Thomas、Audrey（進階）；<b>Chrome</b> 有 Google français。',
    hintGender: '法文的形容詞、過去分詞會依你的性別變化（例：Enchanté / Enchantée）。',
    trackNote: '第 1–2 週巴黎旅行，第 3–4 週巴黎辦公室職場。',
  },
  es: {
    code: 'es',
    zh: '西班牙文',
    native: 'Español',
    flag: '🇪🇸',
    locale: 'es-ES',
    brand: '¡Vamos!',
    tagline: '西班牙旅行 × 墨西哥商務',
    accentTitle: '西語發音重點',
    accentEn: 'Suena nativo',
    defaultName: 'Alex',
    gendered: true,
    greet: (h) => (h < 5 ? 'Buenas noches' : h < 13 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches'),
    score: ['¡Perfecto! 幾乎完美', '¡Casi! 很接近了', 'Vas bien 方向對了', '¡Ánimo! 再聽一次'],
    cheers: '¡Salud!',
    wrap: '¡Y se acabó!',
    sample: '¡Hola! Encantado de conocerte. ¿Vienes por trabajo o de vacaciones?',
    voiceHelp:
      '第 1–2 週用西班牙腔（es-ES）、第 3–4 週用墨西哥腔（es-MX），「自動選擇」會依課程切換。<b>Edge</b>：Microsoft Elvira / Alvaro（西班牙）、Dalia / Jorge（墨西哥）；<b>Mac / iPhone</b>：Mónica、Paulina、Juan；<b>Chrome</b>：Google español。',
    hintGender: '西文的形容詞會依你的性別變化（例：Encantado / Encantada）。',
    trackNote: '第 1–2 週西班牙旅行（西班牙腔），第 3–4 週墨西哥商務（墨西哥腔）。',
  },
  ja: {
    code: 'ja',
    zh: '日文',
    native: '日本語',
    flag: '🇯🇵',
    locale: 'ja-JP',
    brand: '東京から熊本まで',
    tagline: '東京京都大阪旅行 × 日商會議',
    accentTitle: '日語發音重點',
    accentEn: 'ネイティブの音',
    defaultName: 'アレックス',
    gendered: false,
    script: 'ja',
    greet: (h) => (h >= 5 && h < 11 ? 'おはようございます' : h >= 11 && h < 18 ? 'こんにちは' : 'こんばんは'),
    score: ['完璧！ 幾乎完美', 'おしい！ 很接近了', 'いい感じ 方向對了', 'がんばって！ 再聽一次'],
    cheers: '乾杯！',
    wrap: 'お疲れさまでした！',
    sample: 'はじめまして。お会いできてうれしいです。日本へはお仕事ですか？',
    voiceHelp:
      '最自然的日語：<b>Edge</b> 的 Microsoft Nanami / Keita（Natural）；<b>Mac / iPhone</b> 到「設定 → 輔助使用 → 朗讀內容 → 聲音 → 日文」下載 Kyoko、Otoya（進階）；<b>Chrome</b> 有 Google 日本語。',
    hintGender: '',
    trackNote: '第 1–2 週東京、京都、大阪旅行，第 3–4 週和日本合作夥伴開會、參訪熊本工廠。',
  },
};

export const LANG_CODES = Object.keys(LANGS);

/** 目前使用中的語言設定 */
export let L = LANGS.fr;

export function setLang(code) {
  L = LANGS[code] || LANGS.fr;
  return L;
}

export const isJa = () => L.script === 'ja';
