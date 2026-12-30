const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { Voice, GhostNote } = require('vexflow');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, filename);

const { buildFull, buildPart, metronomeEvents } = require('../../lib/score.ts');
const { boomBoomMusescore: song } = require('../../lib/songs/musescore/boom-boom.ts');
const built = buildFull(song);
const source = path.resolve(__dirname, '../../public/scores/musescore/boom-boom-john-lee-hooker-lead-sheet-with-lyrics.mxl');
const range = (a, b) => Array.from({ length: b-a+1 }, (_, i) => String(a+i));

test('diteggiature complete, accordi con dita distinte e continuità sulle legature', () => {
  assert.ok(song.fullTips.some(t => t.includes('Diteggiature proposte')));
  for (const note of built.notes) {
    assert.ok(Number.isInteger(note.finger) && note.finger >= 1 && note.finger <= 5);
    const chord = built.notes.filter(n => n.hand === note.hand && n.start === note.start).sort((a,b) => a.midi-b.midi);
    assert.equal(new Set(chord.map(n => n.finger)).size, chord.length);
    if (note.tieNext) {
      const next = built.notes.find(n => n.hand === note.hand && n.midi === note.midi && n.start === note.start + note.dur);
      assert.ok(next);
      assert.equal(next.finger, note.finger);
    }
  }
  for (let i=1;i<built.part.measures.length;i++) {
    const notes = built.notes.filter(n => n.hand === 'L' && n.measure === i);
    assert.deepEqual(notes.map(n => n.finger), notes.map((_,j) => j%2 === 0 ? 5 : 1));
  }
});

test('il renderer VexFlow accetta il levare di 3½ movimenti con il metro nominale', () => {
  assert.throws(() => new Voice({numBeats: built.measureLengths[0]/4, beatValue:4}), /positive safe integers/);
  const voice = new Voice(built.measureSignatures[0]).setMode(Voice.Mode.SOFT);
  voice.addTickables(['h','q','8'].map((duration)=>new GhostNote({duration})));
  assert.equal(voice.getTicksUsed().value()/voice.getTotalTicks().value(), 14/16);
  for (const signature of new Set(built.measureSignatures)) {
    assert.doesNotThrow(()=>new Voice(signature).setMode(Voice.Mode.SOFT));
  }
});

test('Boom Boom è nella sezione Da Musescore e distingue il basso aggiunto dalla melodia originale', () => {
  const { SONGS, FROM_MUSESCORE } = require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.find((s) => s.slug === song.slug), song);
  assert.equal(SONGS.filter((s) => s.slug === song.slug).length, 1);
  assert.equal(song.composer, 'John Lee Hooker');
  assert.ok(song.credit.includes('basso semplice aggiunto'));
  assert.ok(song.parts.every((p) => p.tempo === 152));
});

test('sviluppa tre strofe e due ritornelli senza allungare le battute incomplete', () => {
  assert.deepEqual(built.labels, ['Levare', ...range(1,25), ...range(14,25), ...range(14,24), ...range(26,38), ...range(27,36), ...range(39,40)]);
  assert.equal(built.part.measures.length, 74);
  assert.equal(built.measureCount, 73);
  assert.equal(built.length, 1166);
  assert.deepEqual(built.partStarts, [0,14,26,38,50,62]);
  assert.deepEqual([built.measureLengths[0], built.measureLengths[12], built.measureLengths[13]], [14,4,12]);
});

test('il basso alterna fondamentale e quinta sugli accordi correnti, con pausa nel levare', () => {
  const pitches = { C: [36,43], C6: [36,43], F7: [41,48], G7: [43,50] };
  for (let i=0; i<built.part.measures.length; i++) {
    const row = built.part.measures[i];
    const notes = built.notes.filter((n) => n.hand === 'L' && n.measure === i);
    if (i===0) { assert.deepEqual(notes, []); continue; }
    assert.ok(pitches[row.chords[0]]);
    assert.deepEqual(notes.map((n) => n.midi), Array.from({length: built.measureLengths[i]/4}, (_, j) => pitches[row.chords[0]][j%2]));
    assert.ok(notes.every((n) => n.dur === 4));
    assert.equal(notes[0].start, built.measureStarts[i]);
  }
});

test('il testo segue la strofa corrente, comprese le sillabe unite', () => {
  const lyric = (part, number) => song.parts[part].measures.find((m) => m.sourceNumber === number).lyrics?.join(' ');
  assert.equal(lyric(1,15), 'gonna shoot you right');
  assert.equal(lyric(2,15), 'I like the way you');
  assert.equal(lyric(3,15), 'I mean right');
  assert.equal(lyric(1,14), 'BOOM,');
  assert.equal(lyric(2,14), 'walk,');
  assert.equal(lyric(3,14), 'now,');
});

test('click e movimenti sono allineati dopo il levare di sette crome', () => {
  assert.deepEqual(metronomeEvents(built,0,20), [
    {pos:2,strong:false}, {pos:6,strong:false}, {pos:10,strong:false}, {pos:14,strong:true}, {pos:18,strong:false},
  ]);
  assert.deepEqual(metronomeEvents(built,-16,0).map((b) => b.pos), [-14,-10,-6,-2]);
  const normal = buildFull({...song, parts:[{...song.parts[0], pickup:false, measures:[
    {chords:['C'],rh:'C5:16',lh:'C2:16'}, {chords:['F'],rh:'F5:16',lh:'F2:16'},
  ]}]});
  assert.deepEqual(metronomeEvents(normal,0,17), [
    {pos:0,strong:true}, {pos:4,strong:false}, {pos:8,strong:false}, {pos:12,strong:false}, {pos:16,strong:true},
  ]);
});

test('costruisce tutte le parti senza avvisi e conserva il file originale', () => {
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'), '2365c483bb97d4a58cb098d2fe3815f7c55d7c512410d5e83ebcbe0a1e0cb8d6');
  const warnings=[], old=console.warn;
  console.warn=(...args)=>warnings.push(args.join(' '));
  try { buildFull(song);song.parts.forEach((p)=>buildPart(song,p)); } finally {console.warn=old;}
  assert.deepEqual(warnings,[]);
});

test('la melodia destra coincide con il lead sheet lungo tutte le ripetizioni', () => {
  const indices=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
  const order=[...indices(0,26),...indices(14,26),...indices(14,25),...indices(26,39),...indices(27,37),...indices(39,41)];
  const audit = spawnSync(process.env.PYTHON || 'python', [path.resolve(__dirname, '../musicxml/audit_mxl.py'), source, '--order', JSON.stringify(order)], {encoding:'utf8', windowsHide:true});
  assert.equal(audit.status,0,audit.stderr || String(audit.error));
  const original=JSON.parse(audit.stdout);
  assert.equal(original.durations.length,74);
  assert.equal(original.length,built.length);
  assert.ok(original.notes.every((n)=>n[3]==='R'));
  const converted=built.notes.filter((n)=>n.hand==='R'&&!n.tied).map((n)=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
  const sorted=(a)=>a.map(JSON.stringify).sort();
  assert.deepEqual(sorted(converted),sorted(original.notes));
});
