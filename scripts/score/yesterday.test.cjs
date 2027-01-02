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
const {yesterdayMusescore:song}=require('../../lib/songs/musescore/yesterday.ts');
const built=buildFull(song);
const source=path.resolve(__dirname,'../../public/scores/musescore/yesterday-duo.mxl');
const range=(a,b)=>Array.from({length:b-a},(_,i)=>i+a);
const order=[...range(0,10),...range(3,10),...range(10,29)];

test('catalogo, navigazione, metronomo e levare di una croma',()=>{
  const {FROM_MUSESCORE,SONGS}=require('../../lib/songs/index.ts');
  assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
  assert.equal(SONGS.filter(s=>s.slug===song.slug).length,1);
  assert.equal(built.length,562);
  assert.deepEqual(built.measureLengths,[2,...Array(35).fill(16)]);
  assert.deepEqual(song.parts.flatMap(p=>p.measures).map(m=>m.sourceNumber),order.map(i=>i+1));
  assert.ok(song.parts.every(p=>p.tempo===80));
  assert.equal(song.parts[0].pickup,true);
});

test('le note di entrambe le parti coincidono con la fonte, anche fra voci e unisoni',()=>{
  for(const [part,hand] of [['P1','R'],['P2','L']]){
    const audit=spawnSync('python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source,'--part',part,'--cross-voice-ties','--order',JSON.stringify(order)],{encoding:'utf8',windowsHide:true});
    assert.equal(audit.status,0,audit.stderr);
    const expected=JSON.parse(audit.stdout);
    assert.equal(expected.length,built.length);
    assert.deepEqual(expected.durations,built.measureLengths);
    const unisons=new Map();
    for(const n of expected.notes){
      const key=`${n[0]}:${n[1]}`;
      const prior=unisons.get(key);
      if(!prior||prior[2]<n[2])unisons.set(key,[n[0],n[1],n[2],hand]);
    }
    const actual=built.notes.filter(n=>n.hand===hand&&!n.tied).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
    const sort=rows=>rows.map(JSON.stringify).sort();
    assert.deepEqual(sort(actual),sort([...unisons.values()]));
  }
});

test('diteggiature complete sulle voci tenute, accordi e legature; parti e tonalità senza avvisi',()=>{
  for(const n of built.notes){
    assert.ok(Number.isInteger(n.finger)&&n.finger>=1&&n.finger<=5);
    if(n.tieNext){
      const next=built.notes.find(other=>other.hand===n.hand&&other.midi===n.midi&&Math.abs(other.start-n.start-n.dur)<1e-8);
      assert.ok(next);
      assert.equal(next.finger,n.finger);
    }
    const sounding=built.notes.filter(other=>other.hand===n.hand&&other.start<=n.start&&other.start+other.dur>n.start);
    for(const other of sounding)if(other.midi!==n.midi)assert.notEqual(other.finger,n.finger);
  }
  const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
  try{song.parts.forEach(p=>buildPart(song,p));KEYS.forEach(k=>buildFull(song,k));}
  finally{console.warn=old;}
  assert.deepEqual(warnings,[]);
});
