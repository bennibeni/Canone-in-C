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

const { buildFull, buildPart, keyTonic, modeName, KEYS } = require('../../lib/score.ts');
const { soWhatMusescore: song } = require('../../lib/songs/musescore/so-what.ts');
const built = buildFull(song, KEYS[0]);
const source = path.resolve(__dirname, '../../public/scores/musescore/so-what.mxl');

test('So What è nella sezione Da Musescore e viene identificato come Re dorico', () => {
  const { SONGS, FROM_MUSESCORE } = require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.find((s) => s.slug === song.slug), song);
  assert.equal(SONGS.filter((s) => s.slug === song.slug).length, 1);
  assert.equal(song.composer, 'Miles Davis');
  assert.equal(song.baseKey, 'C');
  assert.equal(keyTonic(song, 'C'), 'D');
  assert.equal(keyTonic(song, 'Db'), 'Eb');
  assert.equal(modeName(song), 'dorico');
  assert.ok(song.parts.every((p) => p.tempo === 120));
});

test('sviluppa le volte e la ripresa finale come indicato nel file', () => {
  const pass = [
    ...Array.from({ length: 9 }, (_, i) => String(i+1)),
    ...Array.from({ length: 7 }, (_, i) => String(i+2)),
    ...Array.from({ length: 82 }, (_, i) => String(i+10)),
  ];
  assert.equal(built.measureCount, 196);
  assert.equal(built.length, 3136);
  assert.deepEqual(built.labels, [...pass, ...pass]);
  assert.deepEqual(built.partStarts, [0, 32, 65, 98, 130, 163]);
  assert.equal(song.parts.reduce((n, p) => n + buildPart(song, p).length, 0), built.length);
});

test('conserva gli attacchi armonici all’ottavo e quattordicesimo sedicesimo', () => {
  const row = built.part.measures[1];
  assert.deepEqual(row.chords, ['N.C.', 'Em7', 'Dm7']);
  assert.deepEqual(row.chordOffsets, [0, 8, 14]);
  const bridge = built.part.measures.find((m) => m.sourceNumber === 11);
  assert.deepEqual(bridge.chords, ['N.C.', 'Fm7', 'Ebm7']);
  assert.deepEqual(bridge.chordOffsets, [0, 8, 14]);
  assert.equal(built.part.measures.find((m) => m.sourceNumber === 43).chords[0], 'Ebm7');
});

test('mantiene il file originale e costruisce tutte le parti senza avvisi', () => {
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'), '001a402f9b56e627d6810f192dde3d2b18ed9e41b70f5c7859e172b6db1b503f');
  const warnings = [], old = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try { buildFull(song); song.parts.forEach((p) => buildPart(song, p)); } finally { console.warn = old; }
  assert.deepEqual(warnings, []);
  assert.ok(built.notes.every((n) => n.start + n.dur <= built.length));
});

test('note, attacchi e durate coincidono con il MusicXML lungo tutte le ripetizioni', () => {
  const audit = spawnSync(process.env.PYTHON || 'python', [path.resolve(__dirname, '../musicxml/audit_mxl.py'), source], { encoding: 'utf8', windowsHide: true });
  assert.equal(audit.status, 0, audit.stderr || String(audit.error));
  const original = JSON.parse(audit.stdout);
  assert.equal(original.durations.length, 91);
  const expected = [];
  let base = 0;
  const ranges = [[0, 9], [1, 8], [9, 91]];
  for (const [first, stop] of [...ranges, ...ranges]) {
    const from = first * 16 * 180, until = stop * 16 * 180;
    for (const [midi, start, duration, hand] of original.notes) {
      const a = Math.max(start, from), b = Math.min(start + duration, until);
      if (b > a) expected.push([midi, base + a - from, b - a, hand]);
    }
    base += until - from;
  }
  const converted = built.notes.filter((n) => !n.tied).map((n) => [n.midi, Math.round(n.start * 180), Math.round((n.hold ?? n.dur) * 180), n.hand]);
  const sorted = (a) => a.map(JSON.stringify).sort();
  assert.deepEqual(sorted(converted), sorted(expected));
});
