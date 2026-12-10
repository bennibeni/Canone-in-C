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
const { singSingSingMusescore: song } = require('../../lib/songs/musescore/sing-sing-sing.ts');
const identityAb = { ...KEYS.find((k) => k.id === 'C'), shift: 0, semis: 0 };
const built = buildFull(song, identityAb);
const source = path.resolve(__dirname, '../../public/scores/musescore/sing-sing-sing-1938-carnegie-hall-piano-transcription.mxl');




const order=[...Array.from({length:19},(_,i)=>i),...Array.from({length:7},(_,i)=>11+i),...Array.from({length:69},(_,i)=>19+i),...Array.from({length:7},(_,i)=>80+i),...Array.from({length:25},(_,i)=>88+i),...Array.from({length:8},(_,i)=>105+i),...Array.from({length:65},(_,i)=>113+i),...Array.from({length:8},(_,i)=>170+i),...Array.from({length:112},(_,i)=>178+i)];
test('catalogo, ripetizioni, metri e sorgente',()=>{
 const {FROM_MUSESCORE}=require('../../lib/songs/index.ts');
 assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
 assert.equal(keyTonic(song,'C'),'A');assert.equal(built.measureCount,320);
 assert.equal(built.length,5128);assert.ok(song.parts.every(p=>p.tempo===220));
 assert.equal(song.swing,true);assert.deepEqual(built.labels,order.map(i=>String(i+1)));
 assert.equal(built.measureSignatures[built.labels.indexOf('185')],'2/2');
 assert.equal(built.measureSignatures[built.labels.indexOf('186')],'6/4');
 assert.equal(built.measureLengths[built.labels.indexOf('186')],24);
 assert.equal(built.measureSignatures[built.labels.indexOf('187')],'4/4');
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'2b58ea76b75c74dfdbe4c4aa9c53bafdfe054ef9e31d3b90a9055a3aef9a24d8');
 assert.ok(built.notes.some(n=>n.voice===2));assert.ok(built.notes.some(n=>n.tuplet?.num===6));
});
test('note, durate e acciaccature coincidono con il MusicXML lungo le ripetizioni',()=>{
 const audit=spawnSync(process.env.PYTHON||'python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source,'--order',JSON.stringify(order)],{encoding:'utf8',windowsHide:true});
 assert.equal(audit.status,0,audit.stderr);const original=JSON.parse(audit.stdout);
 const actual=built.notes.filter(n=>!n.tied&&!n.grace).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
 const sorted=a=>a.map(JSON.stringify).sort();assert.deepEqual(sorted(actual),sorted(original.notes.filter(n=>n[2]>0)));
 const graces=built.notes.filter(n=>n.grace).map(n=>[n.midi,Math.round(n.graceOf*180),n.hand]);
 assert.deepEqual(sorted(graces),sorted(original.notes.filter(n=>n[2]===0).map(n=>[n[0],n[1],n[3]])));
});
test('tutte le parti si costruiscono senza avvisi',()=>{
 const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
 try{buildFull(song,identityAb);song.parts.forEach(p=>buildPart(song,p,identityAb));}finally{console.warn=old;}
 assert.deepEqual(warnings,[]);
});
