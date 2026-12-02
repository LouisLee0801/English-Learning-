// AI 對話夥伴：在瀏覽器直接呼叫 Claude API（使用者自己的 API key，只存在這台裝置）
// SDK 從 CDN 動態載入，沒用到這個功能的人不會下載
import { L } from './langs.js';

const KEY = 'polyglot-society:ai';
const SDK_URL = 'https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.10.0/+esm';

export const MODELS = [
  { id: 'claude-opus-5-5', label: 'Claude Opus 5.5（預設，最自然）' },
  { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5（較省）' },
  { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5（最省、最快）' },
];

export function aiConfig() {
  try {
    return { apiKey: '', model: MODELS[0].id, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return { apiKey: '', model: MODELS[0].id };
  }
}

export function saveAiConfig(cfg) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...aiConfig(), ...cfg }));
  } catch {
    /* 無痕模式：無法保存 */
  }
}

export const hasAi = () => !!aiConfig().apiKey;

let clientPromise = null;
let clientKey = '';
async function client() {
  const { apiKey } = aiConfig();
  if (!apiKey) throw new AiError('no-key', '請先在「設定 → AI 對話夥伴」貼上你的 Anthropic API key。');
  if (!clientPromise || clientKey !== apiKey) {
    clientKey = apiKey;
    clientPromise = import(SDK_URL).then(({ default: Anthropic }) => ({
      Anthropic,
      api: new Anthropic({ apiKey, dangerouslyAllowBrowser: true }),
    }));
  }
  return clientPromise;
}

export class AiError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

/** 把 SDK 的錯誤轉成看得懂的中文 */
function explain(Anthropic, e) {
  if (e instanceof AiError) return e;
  if (Anthropic && e instanceof Anthropic.AuthenticationError) return new AiError('auth', 'API key 無效或已停用，請到「設定」重新貼上。');
  if (Anthropic && e instanceof Anthropic.PermissionDeniedError) return new AiError('perm', '這把 API key 沒有使用這個模型的權限，請到「設定」換一個模型。');
  if (Anthropic && e instanceof Anthropic.PaymentRequiredError) return new AiError('pay', 'API 帳戶餘額不足，請到 Anthropic Console 儲值。');
  if (Anthropic && e instanceof Anthropic.RateLimitError) return new AiError('rate', '請求太頻繁或額度用完了，稍等一下再試。');
  if (Anthropic && e instanceof Anthropic.BadRequestError) return new AiError('bad', `請求被拒絕：${e.message}`);
  if (Anthropic && e instanceof Anthropic.APIConnectionError) return new AiError('net', '連不上 Claude API，請檢查網路。');
  if (Anthropic && e instanceof Anthropic.APIError) return new AiError('api', `Claude API 暫時無法使用（${e.status || ''}），稍後再試。`);
  return new AiError('unknown', `發生錯誤：${e.message || e}`);
}

/** 呼叫 Claude，回傳符合 schema 的 JSON 物件 */
async function askJson({ system, messages, schema }) {
  let Anthropic = null;
  try {
    const c = await client();
    Anthropic = c.Anthropic;
    const { model } = aiConfig();
    const fallback = model === 'claude-haiku-5-5' ? {} : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' };
    const res = await c.api.beta.messages.create({
      model,
      max_tokens: 16000,
      system,
      messages,
      output_config: { effort: 'low', format: { type: 'json_schema', schema } },
      ...fallback,
    });
    if (res.stop_reason === 'refusal') throw new AiError('refusal', 'AI 無法回應這個內容，換個說法或話題試試。');
    if (res.stop_reason === 'max_tokens') throw new AiError('long', '回覆太長被截斷了，請再試一次。');
    const text = res.content.find((b) => b.type === 'text')?.text;
    if (!text) throw new AiError('empty', 'AI 沒有回覆內容，請再試一次。');
    return JSON.parse(text);
  } catch (e) {
    if (e instanceof SyntaxError) throw new AiError('json', 'AI 回覆格式不正確，請再試一次。');
    throw explain(Anthropic, e);
  }
}

const str = { type: 'string' };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });

const TURN_SCHEMA = obj({
  reply: str,
  reply_ruby: str,
  reply_zh: str,
  feedback: obj({ ok: { type: 'boolean' }, corrected: str, explanation_zh: str }),
  suggestions: { type: 'array', items: obj({ text: str, zh: str }) },
});

const LEVELS = {
  A2: 'CEFR A2 (elementary): short sentences, high-frequency words, present/past tense only.',
  B1: 'CEFR B1 (intermediate): natural everyday speech, can include opinions and simple subordinate clauses.',
  B2: 'CEFR B2 (upper-intermediate): natural native-like speech at normal pace, idioms allowed.',
};

const LANG_NAME = { fr: 'French (France)', es: 'Spanish', ja: 'Japanese' };

function systemPrompt({ scenario, level, name, locale }) {
  const lang = L.code === 'es' ? `Spanish (${locale === 'es-MX' ? 'Mexico — use Mexican usage like ustedes, ahorita, platicar' : 'Spain — use Peninsular usage like vosotros, vale'})` : LANG_NAME[L.code];
  return `You are a friendly conversation partner helping a Taiwanese professional practise speaking ${lang}.
The learner's name is ${name}. Their level: ${LEVELS[level] || LEVELS.B1}

Scenario: ${scenario}

How to run the conversation:
- Stay in character and speak only ${lang} in "reply": 1–3 short sentences, then usually ask one natural follow-up question so the learner keeps talking.
- Match the learner's level; if they seem lost, slow down and simplify.
- If the learner writes in Chinese or English, gently answer in ${lang} and model how to say it.
- Never discuss politics or religion; steer back to the scenario.

Fields:
- reply: your next line, plain text.
- reply_ruby: ${L.code === 'ja' ? 'the same Japanese text with every kanji word annotated as {漢字|ひらがな} (word by word; readings in hiragana).' : 'empty string.'}
- reply_zh: natural Traditional Chinese (Taiwan) translation of reply.
- feedback: about the learner's LAST message only. ok=true if it was natural and correct (then corrected = their message unchanged, explanation_zh = a one-line compliment or a more native alternative). Otherwise corrected = the most natural correct version, explanation_zh = the single most important fix, explained briefly in Traditional Chinese (Taiwan). On the opening turn (no learner message yet) set ok=true and leave corrected and explanation_zh empty.
- suggestions: exactly 2 short things the learner could say next at their level, each with a Traditional Chinese translation.`;
}

/** 對話的一回合。history：[{ role: 'user'|'assistant', content }]（assistant 的 content 是 reply 原文） */
export const OPENING = { role: 'user', content: '(The learner just opened the chat. Start the conversation in character.)' };

/** 對話的一回合。history 第一則必須是 OPENING（API 規定第一則訊息由 user 發出） */
export function chatTurn({ scenario, level, name, locale, history }) {
  return askJson({ system: systemPrompt({ scenario, level, name, locale }), messages: history.length ? history : [OPENING], schema: TURN_SCHEMA });
}

const CORRECT_SCHEMA = obj({ corrected: str, natural: str, natural_zh: str, explanation_zh: str, score: { type: 'integer' } });

/** 校正一段回答（我的 20 題、口說里程碑） */
export function correctAnswer({ question, answer, level = 'B1', locale }) {
  const lang = L.code === 'es' ? `Spanish (${locale === 'es-MX' ? 'Mexico' : 'Spain'})` : LANG_NAME[L.code];
  return askJson({
    system: `You are a supportive ${lang} teacher for a Taiwanese professional (level ${level}). Correct their answer.
Fields:
- corrected: their answer with only the necessary grammar/word fixes (keep their meaning and style).
- natural: how a native speaker would say the same thing naturally at ${level} level (2–4 sentences max).
- natural_zh: Traditional Chinese (Taiwan) translation of natural.
- explanation_zh: the 1–3 most important fixes, explained briefly in Traditional Chinese (Taiwan), as a short bullet list using "・".
- score: 1–5 for how understandable and natural the original answer was.
${L.code === 'ja' ? 'Write Japanese with every kanji word annotated as {漢字|ひらがな} in corrected and natural.' : ''}`,
    messages: [{ role: 'user', content: `Question: ${question}\n\nMy answer: ${answer}` }],
    schema: CORRECT_SCHEMA,
  });
}
