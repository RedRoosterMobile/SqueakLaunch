import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { language, setLanguage, t, germanHints, victoryText } from '../src/i18n.js';
import { parseLevelJson, serializeLevel } from '../src/core/level.js';
import { EditorState } from '../src/core/editor.js';

test('English is the default and the fallback for unknown settings', () => {
  assert.equal(language, 'en');
  setLanguage('de');
  assert.equal(t('Resume'), 'Weiter');
  setLanguage('unknown');
  assert.equal(language, 'en');
  assert.equal(t('Resume'), 'Resume');
});

test('each built-in level has a German title and hint', (ctx) => {
  ctx.after(() => setLanguage('en'));
  setLanguage('de');
  for (let n = 1; n <= 9; n++) {
    const { name } = JSON.parse(readFileSync(new URL(`../src/levels/level${n}.json`, import.meta.url)));
    assert.notEqual(t(name), name);
    assert.ok(germanHints[n - 1]?.length);
  }
});

test('German results handle singular and plural', (ctx) => {
  ctx.after(() => setLanguage('en'));
  setLanguage('de');
  assert.match(victoryText(1, 1), /Die Maus .*1 Pfeil\./);
  assert.match(victoryText(6, 4), /Alle 6 Mäuse .*4 Pfeilen\./);
});

test('German validation preserves custom names and JSON fields', (ctx) => {
  ctx.after(() => setLanguage('en'));
  setLanguage('de');
  const draft = new EditorState();
  draft.setName('First Launch');
  assert.match(draft.validate(t).errors[0], /mindestens eine Maus/);
  assert.match(parseLevelJson('{', t).errors[0], /Ungültiges JSON/);
  draft.stamp('mouse', 1, 1, 'right');
  draft.stamp('rocket', 2, 1);
  const level = draft.toLevel();
  assert.deepEqual(parseLevelJson(serializeLevel(level), t).level, level);
  assert.equal(level.name, 'First Launch');
});
