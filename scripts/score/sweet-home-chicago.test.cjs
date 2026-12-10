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
const { sweetHomeChicagoMusescore: song } = require('../../lib/songs/musescore/sweet-home-chicago.ts');
const identityAb = { ...KEYS.find((k) => k.id === 'C'), shift: 0, semis: 0 };
const built = buildFull(song, identityAb);
const source = path.resolve(__dirname, '../../public/scores/musescore/sweet-home-chicago.mxl');




const range=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const order=[...range(0,16),...range(4,15),...range(16,53),...range(17,28),...range(53,91)];
test('catalogo e percorso del ritornello e D.S. al Coda',()=>{
 const {FROM_MUSESCORE}=require('../../lib/songs/index.ts');
 assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
 assert.equal(keyTonic(song,'C'),'C');assert.equal(built.measureCount,113);
 assert.equal(built.length,1808);assert.ok(song.parts.every(p=>p.tempo===124));
 assert.deepEqual(built.labels,order.map(i=>String(i+1)));
 assert.ok(built.measureSignatures.every(s=>s==='4/4'));
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'d84c5b440ab0a6ca11b5009d1ab2eff20368ab9a62d2aea0c02e004124630f17');
});
test('note, durate e abbellimenti coincidono con il MusicXML lungo le riprese',()=>{
 const audit=spawnSync(process.env.PYTHON||'python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source],{encoding:'utf8',windowsHide:true});
 assert.equal(audit.status,0,audit.stderr);const original=JSON.parse(audit.stdout);
 const actual=built.notes.filter(n=>!n.tied&&!n.grace).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
 const expected=[], expectedGraces=[];let base=0;
 for(const [a,b] of [[0,16],[4,15],[16,53],[17,28],[53,91]]){
  const from=a*16*180,until=b*16*180;
  for(const [midi,start,duration,hand] of original.notes){
   if(duration===0){if(start>=from&&start<until)expectedGraces.push([midi,base+start-from,hand]);continue;}
   const x=Math.max(from,start),y=Math.min(until,start+duration);
   if(y>x)expected.push([midi,base+x-from,y-x,hand]);
  }
  base+=until-from;
 }
 const sorted=a=>a.map(JSON.stringify).sort();assert.deepEqual(sorted(actual),sorted(expected));
 const graces=built.notes.filter(n=>n.grace).map(n=>[n.midi,Math.round(n.graceOf*180),n.hand]);
 assert.ok(graces.length>=18);assert.deepEqual(sorted(graces),sorted(expectedGraces));
});
test('parti costruibili senza avvisi',()=>{
 const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
 try{buildFull(song,identityAb);song.parts.forEach(p=>buildPart(song,p,identityAb));}finally{console.warn=old;}
 assert.deepEqual(warnings,[]);
});
