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

const { buildFull, buildPart, KEYS } = require('../../lib/score.ts');
const { sevenNationArmyMusescore: song } = require('../../lib/songs/musescore/seven-nation-army.ts');
const identityG = { ...KEYS.find((k) => k.id === 'G'), shift: 0, semis: 0 };
const built = buildFull(song, identityG);
const source = path.resolve(__dirname, '../../public/scores/musescore/seven-nation-army-arr-nikodem-lorenz.mxl');

test('Seven Nation Army è nella sezione Da Musescore con i crediti dell’arrangiatore', () => {
  const { SONGS, FROM_MUSESCORE } = require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.find((s) => s.slug === song.slug), song);
  assert.equal(SONGS.filter((s) => s.slug === song.slug).length, 1);
  assert.equal(song.title, 'Seven Nation Army');
  assert.ok(song.credit.includes('Nikodem Lorenz'));
  assert.equal(song.baseKey, 'G');
  assert.equal(song.mode, 'minor');
  assert.equal(song.parts[0].tempo, 118);
});

test('sviluppa prime e seconde volte conservando i numeri dello spartito', () => {
  assert.equal(built.measureCount, 71);
  assert.equal(built.length, 1136);
  assert.deepEqual(built.labels, [1, 2, 1, 3, 4, 5, 4, 6, ...Array.from({ length: 63 }, (_, i) => i + 7)].map(String));
  assert.deepEqual(built.partStarts, [0, 8, 24, 40, 56]);
  assert.equal(song.parts.reduce((n, p) => n + buildPart(song, p, identityG).length, 0), built.length);
});

test('mantiene 2/2 scritto e durata di una semibreve, senza alterare gli altri metri', () => {
  assert.ok(built.measureSignatures.every((s) => s === '2/2'));
  assert.ok(built.measureLengths.every((n) => n === 16));
  const { moneyMusescore } = require('../../lib/songs/musescore/money.ts');
  const money = buildFull(moneyMusescore);
  assert.equal(money.measureSignatures[0], '7/4');
  assert.equal(money.measureSignatures[52], '4/4');
  assert.equal(money.measureSignatures[121], '7/4');
});

test('conserva il file originale, le quattro voci e tutte le legature', () => {
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'), 'c6790e998ccfd0b091e8efaae1f2c239e626933d9594b6e588f02a611be37939');
  assert.ok(built.notes.some((n) => n.hand === 'R' && n.voice === 2));
  assert.ok(built.notes.some((n) => n.hand === 'L' && n.voice === 2));
  const warnings = [], old = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try { buildFull(song, identityG); } finally { console.warn = old; }
  assert.deepEqual(warnings, []);
});

test('le note di ogni voce coincidono con il MusicXML lungo il percorso con le volte', () => {
  const audit = spawnSync(process.env.PYTHON || 'python', [path.resolve(__dirname, '../musicxml/audit_mxl.py'), source], { encoding: 'utf8', windowsHide: true });
  assert.equal(audit.status, 0, audit.stderr || String(audit.error));
  const original = JSON.parse(audit.stdout);
  assert.equal(original.durations.length, 69);
  const expected = [];
  let base = 0;
  for (const [first, stop] of [[0, 2], [0, 1], [2, 5], [3, 4], [5, 69]]) {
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
