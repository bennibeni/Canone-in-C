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
const { albachiaraMusescore: song } = require('../../lib/songs/musescore/albachiara.ts');
const source = path.resolve(__dirname, '../../public/scores/musescore/albachiara.mxl');
const order = [
  ...Array.from({ length: 12 }, (_, i) => i),
  8, 9, 10, 11,
  ...Array.from({ length: 9 }, (_, i) => i + 12),
  17, 18, 19, 20,
  ...Array.from({ length: 12 }, (_, i) => i + 21),
];

test('catalogo, fonte originale, ritornelli e tempi della partitura', () => {
  const { FROM_MUSESCORE, SONGS } = require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.filter(s => s.slug === song.slug).length, 1);
  assert.equal(SONGS.filter(s => s.slug === song.slug).length, 1);
  assert.equal(song.composer, 'Vasco Rossi');
  assert.equal(song.collection, 'musescore');
  assert.equal(song.parts.length, 9);
  assert.deepEqual(song.parts.flatMap(p => p.measures).map(m => m.sourceNumber), order.map(i => i + 1));
  assert.deepEqual(song.parts.map(p => p.tempo), [70, 32.5, 70, 70, 70, 70, 70, 70, 70]);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'), '3072f0f9372b48db793e91e5ae0fcb6e0d6f009b7a7c18dcb165bb486e00e625');
  assert.deepEqual(song.parts[7].measures[0].chordOffsets, [0, 7, 15]);
  assert.deepEqual(song.parts[7].measures[0].chords, ['F', 'G/B', 'Am']);
});

test('ogni nota, attacco e durata coincide con il MusicXML lungo il percorso eseguito', () => {
  const audit = spawnSync(process.env.PYTHON || 'python', [path.resolve(__dirname, '../musicxml/audit_mxl.py'), source, '--order', JSON.stringify(order)], {
    encoding: 'utf8', windowsHide: true,
  });
  assert.equal(audit.status, 0, audit.stderr);
  const expected = JSON.parse(audit.stdout);
  const built = buildFull(song);
  assert.equal(built.length, 656);
  assert.equal(built.length, expected.length);
  assert.deepEqual(built.measureLengths, expected.durations);
  const notes = built.notes.filter(n => !n.tied).map(n => [n.midi, Math.round(n.start * 180), Math.round((n.hold ?? n.dur) * 180), n.hand]);
  const sorted = rows => rows.map(JSON.stringify).sort();
  assert.deepEqual(sorted(notes), sorted(expected.notes));
  assert.ok(built.notes.every(n => Number.isInteger(n.finger) && n.finger >= 1 && n.finger <= 5));
});

test('diteggiature complete, dita distinte negli accordi e continuità sulle legature', () => {
  const built = buildFull(song);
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
    if (group.length === 2 && group[1].midi - group[0].midi === 12) {
      assert.deepEqual(fingers, group[0].hand === 'R' ? [1, 5] : [5, 1]);
    }
  }
});

test('parti e trasposizioni costruibili senza avvisi o legature interrotte', () => {
  const warnings = [], previous = console.warn;
  console.warn = (...args) => warnings.push(args.join(' '));
  try {
    for (const key of KEYS) buildFull(song, key);
    for (const part of song.parts) buildPart(song, part);
  } finally {
    console.warn = previous;
  }
  assert.deepEqual(warnings, []);
});
