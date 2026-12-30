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
const { billieJeanMusescore: song } = require('../../lib/songs/musescore/billie-jean.ts');
const identityA = { ...KEYS.find((k) => k.id === 'A'), shift: 0, semis: 0 };
const built = buildFull(song, identityA);
const source = path.resolve(__dirname, '../../public/scores/musescore/billie-jean.mxl');

test('Billie Jean compare una sola volta nella sezione Da Musescore', () => {
  const { SONGS, FROM_MUSESCORE } = require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.find((s) => s.slug === 'billie-jean-musescore'), song);
  assert.equal(SONGS.filter((s) => s.slug === song.slug).length, 1);
  assert.equal(song.title, 'Billie Jean');
  assert.equal(song.baseKey, 'A');
  assert.equal(song.mode, 'minor');
  assert.equal(song.swing, false);
  assert.equal(song.parts[0].tempo, 117);
});

test('sviluppa il D.S. al Coda mantenendo la numerazione originale', () => {
  assert.equal(built.measureCount, 142);
  assert.equal(built.length, 2272);
  assert.deepEqual(built.partStarts, [0, 14, 50, 54, 90]);
  assert.deepEqual(built.labels, [
    ...Array.from({ length: 54 }, (_, i) => String(i + 1)),
    ...Array.from({ length: 36 }, (_, i) => String(i + 15)),
    ...Array.from({ length: 52 }, (_, i) => String(i + 55)),
  ]);
  assert.ok(built.measureLengths.every((n) => n === 16));
  assert.equal(song.parts.reduce((n, p) => n + buildPart(song, p, identityA).length, 0), built.length);
});

test('conserva il file originale e le prime due battute di pausa', () => {
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'), 'a08eca2215ee11768050e3443206a347664de612432876de3812f3b69a6ca68b');
  assert.ok(built.notes.every((n) => n.start >= 32));
  assert.ok(built.notes.some((n) => n.start === 32 && n.hand === 'L' && n.midi === 42));
});

test('le voci e le legature sono valide in ogni parte e nel brano completo', () => {
  const warnings = [], old = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try {
    buildFull(song, identityA);
    song.parts.forEach((p) => buildPart(song, p, identityA));
  } finally { console.warn = old; }
  assert.deepEqual(warnings, []);
  assert.ok(built.notes.every((n) => n.start + n.dur <= built.length));
});

test('diteggiature complete, coerenti sul riff, negli accordi e sulle legature', () => {
  assert.ok(built.notes.every(n => Number.isInteger(n.finger) && n.finger >= 1 && n.finger <= 5));
  const rows = song.parts.flatMap(p => p.measures);
  const riff = 'F#2:2 C#2:2 E2:2 F#2:2 E2:2 C#2:2 B1:2 C#2:2';
  for (const row of rows.filter(m => m.lh === riff)) {
    assert.equal(row.lf, '1 4 2 1 2 4 5 4');
  }
  const attacks = new Map();
  for (const note of built.notes) {
    const key = `${note.hand}:${note.start}`;
    if (!attacks.has(key)) attacks.set(key, []);
    attacks.get(key).push(note);
    if (note.tieNext) {
      const continuation = built.notes.find(n => n.hand === note.hand && n.midi === note.midi && n.start === note.start + note.dur);
      assert.ok(continuation);
      assert.equal(continuation.finger, note.finger);
    }
  }
  for (const group of attacks.values()) {
    group.sort((a, b) => a.midi - b.midi);
    const fingers = group.map(n => n.finger);
    assert.equal(new Set(fingers).size, fingers.length);
    assert.deepEqual(fingers, [...fingers].sort((a, b) => group[0].hand === 'R' ? a - b : b - a));
  }
});

test('note, attacchi e durate coincidono con il MusicXML lungo il percorso D.S./Coda', () => {
  const audit = spawnSync(process.env.PYTHON || 'python', [path.resolve(__dirname, '../musicxml/audit_mxl.py'), source], { encoding: 'utf8', windowsHide: true });
  assert.equal(audit.status, 0, audit.stderr || String(audit.error));
  const original = JSON.parse(audit.stdout);
  assert.equal(original.durations.length, 106);
  const expected = [];
  let base = 0;
  for (const [first, stop] of [[0, 54], [14, 50], [54, 106]]) {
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
