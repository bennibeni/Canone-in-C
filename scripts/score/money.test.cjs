const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, filename);

const { buildFull, buildPart, measureAt, KEYS } = require('../../lib/score.ts');
const { moneyMusescore: song } = require('../../lib/songs/musescore/money.ts');
const identityD = { ...KEYS.find((k) => k.id === 'D'), shift: 0, semis: 0 };
const built = buildFull(song, identityD);
const source = path.resolve(__dirname, '../../public/scores/musescore/money-pink-floyd.mxl');

test('Money è un brano distinto nella nuova sezione Da Musescore', () => {
  const { SONGS, FROM_MUSESCORE } = require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.find((s) => s.slug === 'money-musescore'), song);
  assert.equal(SONGS.filter((s) => s.slug === song.slug).length, 1);
  assert.equal(song.title, 'Money');
  assert.equal(song.collection, 'musescore');
  assert.equal(song.mode, 'minor');
  assert.equal(song.baseKey, 'D'); // Si minore: relativa di Re maggiore.
});

test('conserva 148 battute, quattro parti e tutti i cambi di metro', () => {
  assert.equal(built.measureCount, 148);
  assert.equal(built.length, 3152);
  assert.deepEqual(built.measureBeats.map((b, i, a) => i === 0 || a[i-1] !== b ? [i+1, b] : null).filter(Boolean), [[1, 7], [53, 4], [122, 7], [137, 4]]);
  assert.deepEqual(built.partStarts, [0, 52, 121, 136]);
  assert.deepEqual(built.measureStarts.filter((_, i) => [0, 1, 52, 121, 136, 148].includes(i)), [0, 8, 1436, 2540, 2960, 3152]);
  assert.equal(measureAt(built, 1436), 52);
  assert.equal(song.parts.reduce((n, p) => n + buildPart(song, p, identityD).length, 0), built.length);
});

test('il file conservato è identico all’allegato', () => {
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'), 'd150215a7bbfbf05c2f072615517efd27dbff3a0fdc21c7900fe6d56f8b06059');
});

test('non perde legature e terzine e non produce avvisi di durate incoerenti', () => {
  const warnings = [], old = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try { buildFull(song, identityD); } finally { console.warn = old; }
  assert.deepEqual(warnings, []);
  assert.equal(built.notes.filter((n) => n.tuplet).length, 69);
  assert.ok(built.notes.some((n) => n.hold > n.dur));
  assert.ok(built.notes.every((n) => n.start + n.dur <= built.length + 1e-6));
});

test('note, attacchi, durate e pause corrispondono direttamente al MusicXML', () => {
  const audit = spawnSync(process.env.PYTHON || 'python', [path.resolve(__dirname, '../musicxml/audit_mxl.py'), source], { encoding: 'utf8', windowsHide: true });
  assert.equal(audit.status, 0, audit.stderr || String(audit.error));
  const expected = JSON.parse(audit.stdout);
  assert.equal(built.length, expected.length);
  assert.deepEqual(built.measureLengths, expected.durations);
  const notes = built.notes.filter((n) => !n.tied).map((n) => [n.midi, Math.round(n.start * 180), Math.round((n.hold ?? n.dur) * 180), n.hand]);
  const sorted = (a) => a.map(JSON.stringify).sort();
  assert.deepEqual(sorted(notes), sorted(expected.notes));
});
