// Polyglot Society（法・西・日）單元測試
import test from 'node:test';
import assert from 'node:assert/strict';
import { setLang, LANG_CODES } from '../polyglot/js/langs.js';
import { _setState, defaults, getState } from '../polyglot/js/store.js';
import { loadCourse, setCourse, LESSONS, WEEKS, SOUNDS, VOCAB, tokoItems, getLesson } from '../polyglot/js/course.js';
import { compare, hint, tokenizeLatin, matchCount } from '../polyglot/js/text.js';
import { fill, plain, reading, rubyHtml, say } from '../polyglot/js/script.js';
import { getPlan, completeLessonStep, nextLesson, dueCards, seedDailyVocab } from '../polyglot/js/plan.js';
import { setDisplayContext, zhVisible } from '../polyglot/js/display.js';
import { _normalize } from '../polyglot/js/views/numbers.js';
import { _setState as setRaw, getState as raw, defaults as defs } from '../polyglot/js/store.js';
import { addDays, todayStr } from '../polyglot/js/util.js';

const KANJI = /[㐀-䶿一-鿿豈-﫿々〆]/;
const RUBY = /\{([^{}|]+)\|([^{}|]+)\}/g;

async function use(lang, settings = {}) {
  setLang(lang);
  const s = defaults(lang);
  s.settings.startDate = '';
  s.settings.dailyNew = 0;
  Object.assign(s.settings, settings);
  _setState(s);
  await loadCourse(lang);
}

for (const lang of LANG_CODES) {
  test(`${lang}: every lesson has complete content`, async () => {
    await use(lang);
    assert.ok(WEEKS.length >= 4 && WEEKS.length <= 12);
    assert.equal(LESSONS.length, WEEKS.length * 5);
    assert.ok(SOUNDS?.groups?.length >= 4, 'pronunciation intro');
    const ids = new Set();
    for (const l of LESSONS) {
      assert.ok(!ids.has(l.id), `duplicate id ${l.id}`);
      ids.add(l.id);
      assert.equal(l.track, l.week <= 2 ? 'travel' : l.week <= 4 ? 'business' : l.week <= 8 ? 'social' : 'industry', `${l.id} track`);
      assert.ok(l.lines.filter((x) => x.you).length >= 5, `${l.id} needs >= 5 You lines`);
      assert.ok(l.lines.every((x) => x.you || l.cast[x.speaker]), `${l.id} has a speaker missing from cast`);
      assert.ok(l.phrases.length >= 7, `${l.id} phrases`);
      assert.ok(l.accent.length >= 2, `${l.id} accent`);
      assert.ok(l.homework && l.tip && l.goal && l.scene && l.title && l.titleZh, `${l.id} incomplete`);
      assert.ok(tokoItems(l).length >= 12, `${l.id} toko items`);
      const texts = [...l.lines.map((x) => x.text), ...l.phrases.map((p) => p.text), ...l.accent.map((a) => a.word)];
      for (const t of texts) {
        if (lang === 'ja') {
          const bare = t.replace(RUBY, '').replace('{name}', '');
          assert.ok(![...bare].some((c) => KANJI.test(c)), `${l.id} kanji without reading: ${t}`);
          assert.ok(!/[{}]/.test(bare), `${l.id} broken braces: ${t}`);
        } else {
          const rest = t.replace(/\{\{[^{}|]*\|[^{}|]*\}\}/g, '').replace(/\{name\}/g, '');
          assert.ok(!/[{}|]/.test(rest), `${l.id} broken template: ${t}`);
        }
      }
    }
  });
}

test('es: Spain for weeks 1–2 and 5–8, Mexico for weeks 3–4 and 9–12', async () => {
  await use('es');
  for (const l of LESSONS) assert.equal(l.locale, l.week <= 2 || (l.week >= 5 && l.week <= 8) ? 'es-ES' : 'es-MX', l.id);
  const item = tokoItems(getLesson('w3d1'))[0];
  assert.equal(item.locale, 'es-MX');
});

test('fill: name and gender agreement', async () => {
  await use('fr', { name: 'Louise', youGender: 'f' });
  assert.equal(fill('Enchanté{{|e}}, je suis {name}.'), 'Enchantée, je suis Louise.');
  assert.equal(fill('Je suis {{ravi|ravie}} !', { gender: 'm' }), 'Je suis ravi !');
  await use('es', { name: 'Leo', youGender: 'm' });
  assert.equal(fill('Encantad{{o|a}}, soy {name}.'), 'Encantado, soy Leo.');
});

test('ruby helpers', () => {
  const t = '{予約|よやく}をお{願|ねが}いします。';
  assert.equal(plain(t), '予約をお願いします。');
  assert.equal(reading(t), 'よやくをおねがいします。');
  assert.equal(rubyHtml('{東京|とうきょう}'), '<ruby>東京<rt>とうきょう</rt></ruby>');
});

test('fr: compare ignores accents, case, punctuation and elision spacing', async () => {
  await use('fr');
  assert.deepEqual(tokenizeLatin("J'ai réservé une table."), ['j', 'ai', 'reserve', 'un', 'table']);
  assert.equal(compare('Un café, s’il vous plaît !', "un cafe s'il vous plait").score, 1);
  assert.equal(compare('Je voudrais deux croissants.', 'je voudrais 2 croissants').score, 1);
  const r = compare('Je voudrais un café crème.', 'je voudrais café');
  assert.ok(r.score > 0.5 && r.score < 1);
  assert.match(r.targetHtml, /<mark class="miss">crème\.<\/mark>/);
  assert.equal(hint('Ça marche !'), 'Ç_ m_____ !');
});

test('fr/es: number words', async () => {
  await use('fr');
  assert.deepEqual(tokenizeLatin('22'), ['vingt', 'deux']);
  assert.deepEqual(tokenizeLatin('71'), ['soixante', 'et', 'onze']);
  assert.deepEqual(tokenizeLatin('11,50'), ['onze', 'cinquante']);
  await use('es');
  assert.deepEqual(tokenizeLatin('22'), ['veintidos']);
  assert.deepEqual(tokenizeLatin('45'), ['cuarenta', 'y', 'cinco']);
  assert.equal(compare('¿Me pones dos cañas, por favor?', 'me pones 2 canas por favor').score, 1);
});

test('ja: kanji, kana and katakana answers all match by reading', async () => {
  await use('ja');
  const target = '{予約|よやく}をお{願|ねが}いします。';
  assert.equal(compare(target, '予約をお願いします').score, 1);
  assert.equal(compare(target, 'よやくをおねがいします').score, 1);
  assert.equal(compare(target, '予約をおねがいします。').score, 1);
  assert.equal(compare('コーヒーを{一|ひと}つください。', 'こーひーをひとつください').score, 1);
  assert.equal(compare('{三時|さんじ}です。', '3時です').score, 1);
  const r = compare('{二名|にめい}で{予約|よやく}しています。', '予約しています');
  assert.ok(r.score > 0.5 && r.score < 1);
  assert.match(r.targetHtml, /<mark class="miss"><ruby>二名<rt>にめい<\/rt><\/ruby><\/mark>/);
  assert.ok(!r.answerHtml.includes('mark'));
  assert.ok(matchCount(target, '予約お願いします').count >= 8);
  assert.equal(say('{name}です。', { name: 'リー' }), 'リーです。');
});

test('ja: hint shows the first character of each chunk', async () => {
  await use('ja');
  assert.equal(hint('{予約|よやく}をお{願|ねが}いします。'), '予○○○ 願○○○○。');
  assert.equal(hint('コーヒーを{一|ひと}つください。'), 'コ○○○○ 一○○○○○。');
});

test('plan works per language: weekday lesson, completion seeds the notebook', async () => {
  for (const lang of LANG_CODES) {
    await use(lang);
    const monday = '2026-12-07';
    const plan = getPlan(monday);
    assert.equal(plan.mode, 'weekday');
    assert.equal(plan.lessonId, 'w1d1');
    assert.equal(plan.steps.length, 5);
    ['listen', 'shadow', 'toko'].forEach((s) => completeLessonStep('w1d1', s, monday));
    assert.equal(nextLesson().id, 'w1d2');
    const nb = Object.values(getState().notebook);
    assert.equal(nb.length, tokoItems(LESSONS[0]).length);
    assert.ok(nb.every((c) => c.text && c.zh && c.locale));
    assert.equal(dueCards(addDays(todayStr(), 1)).length, nb.length);
  }
});

test('weeks 1–4 get grammar + quiz from extras; every lesson from week 5 has its own', async () => {
  for (const lang of LANG_CODES) {
    await use(lang);
    for (const l of LESSONS) {
      assert.ok(l.grammar?.drills?.length >= 5, `${lang} ${l.id} grammar`);
      assert.equal(l.quiz?.length, 3, `${lang} ${l.id} quiz`);
      l.quiz.forEach((q) => assert.ok(q[2] >= 0 && q[2] < q[1].length, `${lang} ${l.id} quiz answer index`));
    }
  }
});

test('scaffolding: Chinese shown in weeks 1–2, hidden from week 3 in auto mode; settings override', async () => {
  await use('fr');
  setDisplayContext(1);
  assert.equal(zhVisible(), true);
  setDisplayContext(3);
  assert.equal(zhVisible(), false);
  setDisplayContext(null);
  assert.equal(zhVisible(), true);
  await use('fr', { showZh: 'on' });
  setDisplayContext(9);
  assert.equal(zhVisible(), true);
});

test('v1 boolean display settings migrate to the new modes', () => {
  setLang('ja');
  const s = defs('ja');
  s.settings.showZh = true;
  s.settings.furigana = false;
  setRaw(s);
  assert.equal(raw().settings.showZh, 'auto');
  assert.equal(raw().settings.furigana, 'none');
});

test('numbers drill normalizes recognized and typed answers', () => {
  assert.equal(_normalize('12 345', 'big'), '12345');
  assert.equal(_normalize('12.345', 'big'), '12345');
  assert.equal(_normalize('1,280円', 'price'), '1280');
  assert.equal(_normalize('12,50 €', 'price'), '12.5');
  assert.equal(_normalize('12.50', 'price'), '12.5');
  assert.equal(_normalize('3,5 %', 'pct'), '3.5');
  assert.equal(_normalize('14h30', 'time'), '14:30');
  assert.equal(_normalize('14:30', 'time'), '14:30');
  assert.equal(_normalize('3/14', 'date'), '3/14');
});

test('daily core vocabulary is seeded once per day', async () => {
  setLang('es');
  const s = defs('es');
  s.settings.startDate = '';
  s.settings.dailyNew = 3;
  _setState(s);
  setCourse({ weeks: [], lessons: [], vocab: [['ser', '是', 'A1'], ['estar', '在', 'A1'], ['tener', '有', 'A1'], ['hacer', '做', 'A1']] }, 'es');
  assert.equal(seedDailyVocab('2026-12-07'), 3);
  assert.equal(seedDailyVocab('2026-12-07'), 0);
  assert.equal(seedDailyVocab('2026-12-08'), 1);
  assert.equal(dueCards('2026-12-08').length, 4);
  await loadCourse('fr');
});
