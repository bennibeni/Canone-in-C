const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, filename);
const { buildFull, buildPart, KEYS } = require('../../lib/score.ts');
const { georgiaOnMyMindMusescore: song } = require('../../lib/songs/musescore/georgia-on-my-mind.ts');
const built = buildFull(song);

test('arrangiamento delle immagini separato da Standards, 31 battute e fonti accessibili', () => {
  const { FROM_MUSESCORE, STANDARDS, SONGS } = require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.filter(s => s.slug === song.slug).length, 1);
  assert.ok(STANDARDS.some(s => s.slug === 'georgia-on-my-mind'));
  assert.equal(SONGS.filter(s => s.slug === song.slug).length, 1);
  assert.ok(song.composer.includes('Diane M. McGahee'));
  assert.equal(song.swing, true);
  assert.equal(built.length, 496);
  assert.equal(built.measureCount, 31);
  assert.deepEqual(built.measureLengths, Array(31).fill(16));
  assert.deepEqual(song.parts.flatMap(p => p.measures).map(m => m.sourceNumber), Array.from({length:31},(_,i)=>i+1));
  for (const link of song.links) assert.ok(fs.existsSync(path.resolve(__dirname, '../../public'+link.url)));
});

test('abbellimenti, cromatismi e note tenute delle due pagine', () => {
  const grace = built.notes.filter(n => n.grace);
  assert.equal(grace.length, 6);
  assert.ok(grace.every(n => n.midi === 68 && n.finger >= 1 && n.finger <= 5));
  const attacks = (bar, hand) => built.notes.filter(n => n.measure === bar-1 && n.hand === hand && !n.tied && !n.grace);
  assert.deepEqual(attacks(1,'R').map(n => [n.midi,n.start,n.hold??n.dur]), [[69,0,2],[72,2,14]]);
  assert.deepEqual(attacks(8,'R').map(n => n.midi), [74,74,74,68]);
  assert.deepEqual(attacks(14,'R').map(n => n.midi), [70,62,67,67,65]);
  assert.deepEqual(attacks(20,'R').map(n => n.midi), [72,69,71]);
  assert.deepEqual(attacks(22,'R').map(n => n.midi), [72,74,76,74]);
  assert.deepEqual(attacks(30,'R').map(n => n.midi), [70,62,69,69]);
  assert.deepEqual(attacks(31,'R').map(n => [n.midi,n.hold??n.dur]), [[64,16],[67,2],[65,14]]);
  assert.equal(attacks(31,'L').at(-1).midi, 29);
  const gMinor = attacks(14,'L').filter(n => n.start === 208).map(n => n.midi);
  assert.deepEqual(gMinor, [50,55,58]);
});

test('dita distinte, continuità sulle legature e nessun avviso in tutte le parti', () => {
  for (const n of built.notes) {
    assert.ok(Number.isInteger(n.finger) && n.finger >= 1 && n.finger <= 5);
    if (n.tieNext) {
      const continuation = built.notes.find(other => !other.grace && other.hand === n.hand && other.midi === n.midi && other.start === n.start+n.dur);
      assert.ok(continuation);
      assert.equal(continuation.finger, n.finger);
    }
    if (n.grace) continue;
    const simultaneous = built.notes.filter(other => !other.grace && other.hand === n.hand && other.start <= n.start && other.start+other.dur > n.start);
    for (const other of simultaneous) if (other.midi !== n.midi) assert.notEqual(other.finger,n.finger);
  }
  const warnings=[], old=console.warn;
  console.warn=(...args)=>warnings.push(args.join(' '));
  try {
    song.parts.forEach(p => buildPart(song,p));
    KEYS.forEach(k => buildFull(song,k));
  } finally { console.warn=old; }
  assert.deepEqual(warnings,[]);
});
