// Esegui: node --test scripts/score/compatibility.test.cjs
// Usa il compilatore TypeScript già installato, senza dipendenze di test aggiuntive.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const ts = require('typescript');

require.extensions['.ts'] = (mod, filename) => {
  mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText, filename);
};
const { buildFull, buildPart, measureAt, KEYS } = require('../../lib/score.ts');
const { heyJudeCompleto } = require('../../lib/songs/hey-jude-completo.ts');
const identityF = { ...KEYS.find((k) => k.id === 'F'), shift: 0, semis: 0 };

test('63 battute e levare, con due battute corte e finale nella posizione corretta', () => {
  const b = buildFull(heyJudeCompleto, identityF);
  assert.equal(b.measureCount, 63);
  assert.equal(b.length, 996);
  assert.equal(b.measureLengths[0], 4);
  assert.equal(b.measureLengths[28], 8);
  assert.equal(b.measureLengths[49], 8);
  assert.equal(b.labels[0], 'Levare');
  assert.equal(b.measureStarts[64] - b.measureStarts[60], 64);
  assert.equal(measureAt(b, 3.99), 0);
  assert.equal(measureAt(b, 4), 1);
  for (const i of [28, 29, 49, 50, 60, 63]) {
    assert.equal(measureAt(b, b.measureStarts[i]), i);
    assert.equal(measureAt(b, b.measureStarts[i + 1] - 0.001), i);
  }
});

test('i brani a battute uniformi conservano la durata e i confini precedenti', () => {
  const uniform = {
    ...heyJudeCompleto, parts: [{ ...heyJudeCompleto.parts[0], pickup: false, measures: [
      { chords: ['C'], rh: 'C5:16', lh: 'C3:16' },
      { chords: ['G'], rh: 'D5:16', lh: 'G2:16' },
    ] }],
  };
  assert.deepEqual(buildFull(uniform).measureStarts, [0, 16, 32]);
  assert.deepEqual(buildFull({ ...uniform, beats: 3, parts: [{ ...uniform.parts[0], measures: [
    { chords: ['C'], rh: 'C5:12', lh: 'C3:12' },
    { chords: ['G'], rh: 'D5:12', lh: 'G2:12' },
  ] }] }).measureStarts, [0, 12, 24]);
});

test('le legature non passano dalla melodia alla seconda voce della stessa mano', () => {
  const song = { ...heyJudeCompleto, parts: [{ ...heyJudeCompleto.parts[0], pickup: false, measures: [
    { chords: ['F'], rh: 'C5_:16', rh2: 'r:16', lh: 'r:16' },
    { chords: ['F'], rh: 'C5:16', rh2: 'C5:16', lh: 'r:16' },
  ] }] };
  const b = buildFull(song, identityF);
  assert.equal(b.notes.find((n) => n.start === 0).hold, 32);
  assert.equal(b.notes.find((n) => n.start === 16 && !n.voice).tied, true);
  assert.equal(b.notes.find((n) => n.voice === 2).tied, undefined);
});

test('ogni voce esportata occupa esattamente la propria battuta senza avvisi', () => {
  const warnings = [];
  const warn = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try {
    const b = buildFull(heyJudeCompleto, identityF);
    assert.equal(b.notes.every((n) => n.start + n.dur <= b.length), true);
    assert.deepEqual(warnings, []);
  } finally { console.warn = warn; }
});

test('l’esportazione conserva tutte le note, gli attacchi e le durate della partitura sorgente', { skip: !process.env.SCORE_SOURCE }, () => {
  const filename = path.resolve(process.env.SCORE_SOURCE);
  const mod = { exports: {} };
  const js = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, allowJs: true },
  }).outputText;
  new Function('exports', 'module', js)(mod.exports, mod);
  const { EVENTI, FINE } = mod.exports;
  const b = buildFull(heyJudeCompleto, identityF);
  const source = EVENTI.flatMap((e) => e.note.map((midi) => [
    e.parte, midi, e.tick, e.durata,
  ]));
  const converted = b.notes.filter((n) => !n.tied).map((n) => [
    n.hand === 'L' ? 'sinistra' : n.voice === 2 ? 'destra' : 'melodia',
    n.midi, n.start, n.hold ?? n.dur,
  ]);
  const sorted = (list) => list.map(JSON.stringify).sort();
  assert.equal(b.length, FINE);
  assert.deepEqual(sorted(converted), sorted(source));
  assert.equal(buildPart(heyJudeCompleto, heyJudeCompleto.parts[0], identityF).length, b.length);
});
