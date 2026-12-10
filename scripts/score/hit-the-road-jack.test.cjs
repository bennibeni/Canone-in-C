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
const { hitTheRoadJackMusescore: song } = require('../../lib/songs/musescore/hit-the-road-jack.ts');
const identityAb = { ...KEYS.find((k) => k.id === 'Eb'), shift: 0, semis: 0 };
const built = buildFull(song, identityAb);
const source = path.resolve(__dirname, '../../public/scores/musescore/hit-the-road-jack-easy-piano.mxl');




test('catalogo, struttura e sorgente',()=>{
 const {FROM_MUSESCORE}=require('../../lib/songs/index.ts');
 assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
 assert.equal(keyTonic(song,'Eb'),'C');assert.equal(built.measureCount,41);
 assert.equal(built.length,656);assert.ok(song.parts.every(p=>p.tempo===110));
 assert.deepEqual(built.labels,Array.from({length:41},(_,i)=>String(i+1)));
 assert.ok(song.credit.includes('Svetlana Zemliana'));
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'b499d75713e5a525118a8a9341a17e1680567a13b85a0bf552702ad5fe583883');
});
test('note, durate e sei acciaccature coincidono con il MusicXML',()=>{
 const audit=spawnSync(process.env.PYTHON||'python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source],{encoding:'utf8',windowsHide:true});
 assert.equal(audit.status,0,audit.stderr);const original=JSON.parse(audit.stdout);
 const actual=built.notes.filter(n=>!n.tied&&!n.grace).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
 const sorted=a=>a.map(JSON.stringify).sort();assert.deepEqual(sorted(actual),sorted(original.notes.filter(n=>n[2]>0)));
 const graces=built.notes.filter(n=>n.grace).map(n=>[n.midi,Math.round(n.graceOf*180),n.hand]);
 assert.equal(graces.length,6);assert.deepEqual(sorted(graces),sorted(original.notes.filter(n=>n[2]===0).map(n=>[n[0],n[1],n[3]])));
});
test('tutte le parti si costruiscono senza avvisi',()=>{
 const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
 try{buildFull(song,identityAb);song.parts.forEach(p=>buildPart(song,p,identityAb));}finally{console.warn=old;}
 assert.deepEqual(warnings,[]);
});
