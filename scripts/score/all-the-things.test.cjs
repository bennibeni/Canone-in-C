const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'), {
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},
}).outputText,filename);
const { buildFull, buildPart, KEYS } = require('../../lib/score.ts');
const { allTheThingsYouAreMusescore: song } = require('../../lib/songs/musescore/all-the-things-you-are.ts');
const source = path.resolve(__dirname,'../../public/scores/musescore/all-the-things-you-are-lead-sheet.mxl');
const built = buildFull(song);

test('catalogo, fonte e forma A1–A2–B–A3',()=>{
  const { FROM_MUSESCORE, SONGS } = require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
  assert.equal(SONGS.filter(s=>s.slug===song.slug).length,1);
  assert.deepEqual(song.parts.map(p=>p.measures.length),[8,8,8,12]);
  assert.ok(song.credit.includes('aggiunti'));
  assert.equal(built.length,576);
  assert.ok(song.parts.every(p=>p.tempo===164));
  assert.equal(createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'54f85d4beb39e95296311e9cb3267af5fd141bb7b55083671426932ae32a1da2');
});

test('tutte le note e durate della melodia coincidono con il MusicXML, terzina e legature comprese',()=>{
  const audit=spawnSync('python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source],{encoding:'utf8',windowsHide:true});
  assert.equal(audit.status,0,audit.stderr);
  const expected=JSON.parse(audit.stdout);
  assert.equal(expected.length,built.length);
  assert.deepEqual(expected.durations,built.measureLengths);
  const actual=built.notes.filter(n=>n.hand==='R'&&!n.tied).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
  const sorted=rows=>rows.map(JSON.stringify).sort();
  assert.deepEqual(sorted(actual),sorted(expected.notes));
  assert.equal(built.notes.filter(n=>n.hand==='R'&&n.measure===13&&n.tuplet).length,3);
});

test('accompagnamento compatto solo sui cambi armonici, con alterazioni e accordi coerenti',()=>{
  const steps={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
  const kinds={m7:[0,3,10],maj7:[0,4,11],'7':[0,4,10],m7b5:[0,3,6,10],dim:[0,3,6],'7#5':[0,4,8,10]};
  const rows=song.parts.flatMap(p=>p.measures);
  for(let i=0;i<rows.length;i++){
    const row=rows[i], notes=built.notes.filter(n=>n.hand==='L'&&n.measure===i);
    assert.ok(row.chords.length<=2);
    assert.deepEqual([...new Set(notes.map(n=>n.start-i*16))],row.chordOffsets);
    row.chords.forEach((chord,j)=>{
      const [,letter,acc,suffix]=chord.match(/^([A-G])([b#]?)(.*)$/);
      const root=steps[letter]+(acc==='b'?-1:acc==='#'?1:0);
      const at=i*16+row.chordOffsets[j], group=notes.filter(n=>n.start===at);
      assert.deepEqual(group.map(n=>n.midi%12).sort((a,b)=>a-b),kinds[suffix].map(v=>(v+root+12)%12).sort((a,b)=>a-b));
      assert.ok(group.every(n=>n.midi>=48&&n.midi<60));
      const end=j+1<row.chords.length?row.chordOffsets[j+1]:16;
      assert.ok(group.every(n=>n.dur===end-row.chordOffsets[j]));
    });
  }
  assert.deepEqual(rows[23].chords,['C7#5']);
  assert.deepEqual(rows[13].chords,['Am7b5','D7']);
  assert.deepEqual(rows[13].chordOffsets,[0,8]);
});

test('diteggiature complete e coerenti su accordi e legature; parti e trasposizioni senza avvisi',()=>{
  for(const n of built.notes){
    assert.ok(Number.isInteger(n.finger)&&n.finger>=1&&n.finger<=5);
    const chord=built.notes.filter(other=>other.hand===n.hand&&other.start===n.start);
    assert.equal(new Set(chord.map(other=>other.finger)).size,chord.length);
    if(n.tieNext){
      const next=built.notes.find(other=>other.hand===n.hand&&other.midi===n.midi&&Math.abs(other.start-n.start-n.dur)<1e-8);
      assert.ok(next);
      assert.equal(next.finger,n.finger);
    }
  }
  const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
  try { song.parts.forEach(p=>buildPart(song,p)); KEYS.forEach(k=>buildFull(song,k)); }
  finally {console.warn=old;}
  assert.deepEqual(warnings,[]);
});
