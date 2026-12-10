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
const { moaninMusescore: song } = require('../../lib/songs/musescore/moanin.ts');
const identityAb = { ...KEYS.find((k) => k.id === 'Eb'), shift: 0, semis: 0 };
const built = buildFull(song, identityAb);
const source = path.resolve(__dirname, '../../public/scores/musescore/moanin.mxl');



test('catalogo, struttura e sorgente di Moanin',()=>{
 const {FROM_MUSESCORE}=require('../../lib/songs/index.ts');
 assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
 assert.equal(keyTonic(song,'Eb'),'F');assert.equal(built.measureCount,98);
 assert.equal(built.length,1568);assert.ok(song.parts.every(p=>p.tempo===128));
 assert.equal(song.swing,true);assert.deepEqual(built.partStarts,[0,16,32,48,64,80]);
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'14e7ad0561d4a98155a83301127f09de526a89622d2b2924b1fb43dcdc85571d');
 assert.ok(built.notes.some(n=>n.voice===2));assert.ok(built.notes.some(n=>n.tuplet?.num===3));assert.ok(built.notes.some(n=>n.tuplet?.num===2));
});
test('note principali, durate e acciaccature coincidono con il MusicXML',()=>{
 const audit=spawnSync(process.env.PYTHON||'python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source,'--sustain-ties'],{encoding:'utf8',windowsHide:true});
 assert.equal(audit.status,0,audit.stderr);const original=JSON.parse(audit.stdout);
 const actual=built.notes.filter(n=>!n.tied&&!n.grace).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
 const sorted=a=>a.map(JSON.stringify).sort();assert.deepEqual(sorted(actual),sorted(original.notes.filter(n=>n[2]>0)));
 const graces=built.notes.filter(n=>n.grace).map(n=>[n.midi,Math.round(n.graceOf*180),n.hand]);
 assert.equal(graces.length,49);assert.deepEqual(sorted(graces),sorted(original.notes.filter(n=>n[2]===0).map(n=>[n[0],n[1],n[3]])));
});
test('tutte le parti si costruiscono senza avvisi',()=>{
 const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
 try{buildFull(song,identityAb);song.parts.forEach(p=>buildPart(song,p,identityAb));}finally{console.warn=old;}
 assert.deepEqual(warnings,[]);
});
