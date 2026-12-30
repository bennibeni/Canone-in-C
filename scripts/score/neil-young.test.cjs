const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, filename);
const { buildFull, buildPart, KEYS } = require('../../lib/score.ts');
const cases = [
  ['harvest-moon', 'neil-young-harvest-moon-piano-solo.mxl', 137],
  ['after-the-gold-rush', 'after-the-gold-rush-neil-young-after-the-gold-rush.mxl', 67],
];
for (const [file, source, count] of cases) {
  const song = Object.values(require(`../../lib/songs/musescore/${file}.ts`))[0];
  test(`${file}: catalogo e confronto indipendente di note, durate e ritornelli`, () => {
    const { FROM_MUSESCORE, SONGS } = require('../../lib/songs/index.ts');
    assert.equal(FROM_MUSESCORE.filter(s => s.slug === song.slug).length, 1);
    assert.equal(SONGS.filter(s => s.slug === song.slug).length, 1);
    const order = song.parts.flatMap(p => p.measures).map(m => Number(m.sourceNumber) - 1);
    assert.equal(order.length, count);
    const audit = spawnSync('python', [path.resolve(__dirname, '../musicxml/audit_mxl.py'),
      path.resolve(__dirname, '../../public/scores/musescore', source), '--sustain-ties', '--order', JSON.stringify(order)],
      { encoding: 'utf8', windowsHide: true });
    assert.equal(audit.status, 0, audit.stderr);
    const expected = JSON.parse(audit.stdout), built = buildFull(song);
    assert.equal(built.length, expected.length);
    assert.deepEqual(built.measureLengths, expected.durations);
    const normalized = rows => [...new Set(rows.map(JSON.stringify))].sort();
    const actual = built.notes.filter(n => !n.tied && !n.grace).map(n =>
      [n.midi, Math.round(n.start * 180), Math.round((n.hold ?? n.dur) * 180), n.hand]);
    assert.deepEqual(normalized(actual), normalized(expected.notes.filter(n => n[2] > 0)));
    const graces = built.notes.filter(n => n.grace).map(n => [n.midi, Math.round(n.graceOf * 180), 0, n.hand]);
    assert.deepEqual(normalized(graces), normalized(expected.notes.filter(n => n[2] === 0)));
    assert.deepEqual(song.parts.map(p => p.tempo), file === 'harvest-moon' ? Array(17).fill(112) : [...Array(8).fill(90), 80]);
  });
  test(`${file}: diteggiatura completa, note tenute e costruzione delle parti`, () => {
    const warnings = [], previous = console.warn;
    console.warn = (...args) => warnings.push(args.join(' '));
    try {
      const built = buildFull(song);
      for (const n of built.notes) {
        assert.ok(Number.isInteger(n.finger) && n.finger >= 1 && n.finger <= 5);
        const simultaneous = built.notes.filter(other => !other.grace && !n.grace && other.hand === n.hand &&
          other.start <= n.start + 1e-8 && other.start + other.dur > n.start + 1e-8);
        for (const other of simultaneous) {
          if (other.midi !== n.midi) assert.notEqual(other.finger, n.finger);
        }
        if (n.tieNext) {
          const next = built.notes.find(other => !other.grace && !n.grace && other.hand === n.hand && other.midi === n.midi &&
            Math.abs(other.start - n.start - n.dur) < 1e-8);
          assert.ok(next);
          assert.equal(next.finger, n.finger);
        }
      }
      for (const part of song.parts) buildPart(song, part);
      for (const key of KEYS) buildFull(song, key);
    } finally { console.warn = previous; }
    assert.deepEqual(warnings, []);
  });
}
