const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const assert=require('node:assert/strict');
const {test}=require('node:test');
const ts=require('typescript');
require.extensions['.ts']=(mod,filename)=>mod._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},
}).outputText,filename);
const {buildFull,buildPart,KEYS}=require('../../lib/score.ts');
const {nocturneEasyMusescore:song}=require('../../lib/songs/musescore/nocturne-op-9-no-2-easy.ts');
const built=buildFull(song);
const source=path.resolve(__dirname,'../../public/scores/musescore/nocturne-in-e-flat-major-op-9-no-2-easy.mxl');

test('catalogo, arrangiatore, levare e metro originale',()=>{
  const {FROM_MUSESCORE,SONGS}=require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
  assert.equal(SONGS.filter(s=>s.slug===song.slug).length,1);
  assert.ok(song.composer.includes('Murilo Pedroza'));
  assert.equal(song.baseKey,'Eb');
  assert.equal(song.beats,3);
  assert.equal(song.parts[0].pickup,true);
  assert.ok(song.parts.every(p=>p.tempo===110));
  assert.equal(built.length,772);
  assert.deepEqual(built.measureLengths,[4,...Array(64).fill(12)]);
  assert.deepEqual(song.parts.flatMap(p=>p.measures).map(m=>m.sourceNumber),Array.from({length:65},(_,i)=>i+1));
});

test('confronto indipendente di ogni nota, durata, legatura e acciaccatura con la fonte',()=>{
  const audit=spawnSync('python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source],{encoding:'utf8',windowsHide:true});
  assert.equal(audit.status,0,audit.stderr);
  const expected=JSON.parse(audit.stdout);
  assert.equal(expected.length,built.length);
  assert.deepEqual(expected.durations,built.measureLengths);
  const sort=rows=>rows.map(JSON.stringify).sort();
  const actual=built.notes.filter(n=>!n.tied&&!n.grace).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
  assert.deepEqual(sort(actual),sort(expected.notes.filter(n=>n[2]>0)));
  const graces=built.notes.filter(n=>n.grace);
  assert.equal(graces.length,6);
  assert.deepEqual(sort(graces.map(n=>[n.midi,Math.round(n.graceOf*180),0,n.hand])),sort(expected.notes.filter(n=>n[2]===0)));
  assert.deepEqual(graces.filter(n=>n.measure===5).map(n=>n.midi),[73,72,70]);
  assert.deepEqual(graces.filter(n=>n.measure===49).map(n=>n.midi),[67,70,75]);
});

test('dita complete anche negli abbellimenti, accordi distinti e legature coerenti',()=>{
  for(const n of built.notes){
    assert.ok(Number.isInteger(n.finger)&&n.finger>=1&&n.finger<=5);
    if(n.tieNext){
      const next=built.notes.find(other=>!other.grace&&other.hand===n.hand&&other.midi===n.midi&&Math.abs(other.start-n.start-n.dur)<1e-8);
      assert.ok(next);
      assert.equal(next.finger,n.finger);
    }
    if(n.grace)continue;
    const sounding=built.notes.filter(other=>!other.grace&&other.hand===n.hand&&other.start<=n.start&&other.start+other.dur>n.start);
    for(const other of sounding)if(other.midi!==n.midi)assert.notEqual(other.finger,n.finger);
  }
  const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
  try{song.parts.forEach(p=>buildPart(song,p));KEYS.forEach(k=>buildFull(song,k));}
  finally{console.warn=old;}
  assert.deepEqual(warnings,[]);
});
