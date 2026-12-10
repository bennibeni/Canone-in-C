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

const { buildFull, buildPart, keyTonic, KEYS } = require('../../lib/score.ts');
const { chameleonMusescore: song } = require('../../lib/songs/musescore/chameleon.ts');
const identityAb = { ...KEYS.find((k) => k.id === 'Ab'), shift: 0, semis: 0 };
const built = buildFull(song, identityAb);
const source = path.resolve(__dirname, '../../public/scores/musescore/chameleon-herbie-hancock.mxl');

test('Chameleon è nella sezione Da Musescore con i crediti della trascrizione', () => {
  const { SONGS, FROM_MUSESCORE } = require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.find((s) => s.slug === song.slug), song);
  assert.equal(SONGS.filter((s) => s.slug === song.slug).length, 1);
  assert.ok(song.credit.includes('Alex Allen'));
  assert.equal(keyTonic(song, 'Ab'), 'Bb');
  assert.equal(song.mode, 'dorian');
  assert.ok(song.parts.every((p) => p.tempo === 100));
});

test('sviluppa i quattro ritornelli mantenendo i numeri originali', () => {
  const range = (a, b) => Array.from({ length: b-a+1 }, (_, i) => String(a+i));
  assert.equal(built.measureCount, 92);
  assert.equal(built.length, 1472);
  assert.deepEqual(built.labels, [
    ...range(1,26), ...range(27,34), ...range(27,34), ...range(35,38), ...range(35,38),
    ...range(39,56), ...range(57,58), ...range(57,58), ...range(59,62), ...range(59,62), ...range(63,74),
  ]);
  assert.deepEqual(built.partStarts, [0, 26, 42, 68]);
  assert.equal(song.parts.reduce((n, p) => n + buildPart(song, p, identityAb).length, 0), built.length);
});

test('conserva il file originale e le pause del finale senza inventare parti di batteria', () => {
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'), 'ecd1d6c4c55bd26f958048d60b2f2d3f156755bb5d4d14a2d248c8b3df3eaca7');
  const silence = built.measureStarts[built.labels.indexOf('69')];
  assert.ok(built.notes.every((n) => n.start + (n.hold ?? n.dur) <= silence));
  assert.ok(song.parts.flatMap((p) => p.measures).every((m) => m.chords.length === 0));
});

test('costruisce tutte le parti con range della tastiera valido e senza avvisi', () => {
  const warnings = [], old = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try {
    buildFull(song, identityAb);
    song.parts.forEach((p) => {
      const b = buildPart(song, p, identityAb);
      assert.ok(Number.isFinite(b.minMidi) && Number.isFinite(b.maxMidi));
    });
  } finally { console.warn = old; }
  assert.deepEqual(warnings, []);
});

test('note, attacchi e durate coincidono con il MusicXML lungo tutti i ritornelli', () => {
  const audit = spawnSync(process.env.PYTHON || 'python', [path.resolve(__dirname, '../musicxml/audit_mxl.py'), source], { encoding: 'utf8', windowsHide: true });
  assert.equal(audit.status, 0, audit.stderr || String(audit.error));
  const original = JSON.parse(audit.stdout);
  assert.equal(original.durations.length, 74);
  const expected = [];
  let base = 0;
  for (const [first, stop] of [[0, 34], [26, 38], [34, 58], [56, 62], [58, 74]]) {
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
