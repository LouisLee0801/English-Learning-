// Polyglot Society（法・西・日）單元測試
import test from 'node:test';
import assert from 'node:assert/strict';
import { setLang, LANG_CODES } from '../polyglot/js/langs.js';
import { _setState, defaults, getState } from '../polyglot/js/store.js';
import { loadCourse, LESSONS, WEEKS, SOUNDS, tokoItems, getLesson } from '../polyglot/js/course.js';
import { compare, hint, tokenizeLatin, matchCount } from '../polyglot/js/text.js';
import { fill, plain, reading, rubyHtml, say } from '../polyglot/js/script.js';
import { getPlan, completeLessonStep, nextLesson, dueCards } from '../polyglot/js/plan.js';
import { addDays, todayStr } from '../polyglot/js/util.js';

const KANJI = /[㐀-䶿一-鿿豈-﫿々〆]/;
const RUBY = /\{([^{}|]+)\|([^{}|]+)\}/g;

async function use(lang, settings = {}) {
  setLang(lang);
  const s = defaults(lang);
  s.settings.startDate = '';
  Object.assign(s.settings, settings);
  _setState(s);
  await loadCourse(lang);
}

for (const lang of LANG_CODES) {
  test(`${lang}: 20 lessons with complete content`, async () => {
    await use(lang);
    assert.equal(WEEKS.length, 4);
    assert.equal(LESSONS.length, 20);
    assert.ok(SOUNDS?.groups?.length >= 4, 'pronunciation intro');
    const ids = new Set();
    for (const l of LESSONS) {
      assert.ok(!ids.has(l.id), `duplicate id ${l.id}`);
      ids.add(l.id);
      assert.equal(l.track, l.week <= 2 ? 'travel' : 'business', `${l.id} track`);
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

test('es: Spain for travel weeks, Mexico for business weeks', async () => {
  await use('es');
  for (const l of LESSONS) assert.equal(l.locale, l.week <= 2 ? 'es-ES' : 'es-MX', l.id);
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
