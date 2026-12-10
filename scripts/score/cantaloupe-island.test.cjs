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
const { cantaloupeIslandMusescore: song } = require('../../lib/songs/musescore/cantaloupe-island.ts');
const identityAb = { ...KEYS.find((k) => k.id === 'Ab'), shift: 0, semis: 0 };
const built = buildFull(song, identityAb);
const source = path.resolve(__dirname, '../../public/scores/musescore/cantaloupe-island-herbie-hancock-cantaloop-2-0-cantaloop-piano-6.mxl');


test('catalogo e struttura delle 100 battute',()=>{
 const {FROM_MUSESCORE}=require('../../lib/songs/index.ts');
 assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
 assert.equal(song.mode,'minor');assert.equal(keyTonic(song,'Ab'),'F');
 assert.ok(song.parts.every(p=>p.tempo===115));
 assert.equal(built.measureCount,100);assert.equal(built.length,1600);
 assert.deepEqual(built.partStarts,[0,18,34,50,66,82]);
 assert.ok(built.notes.every(n=>n.start>=32));
 assert.ok(song.parts.flatMap(p=>p.measures).some(m=>m.rh2));
 assert.ok([...built.notes,...built.rests].some(n=>n.dur===0.25));
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'79897a363b248e97b295fec14448a01ed777ad5c32659470d8600a4107d79ee8');
});
test('note e durate coincidono con il MusicXML',()=>{
 const audit=spawnSync(process.env.PYTHON||'python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source],{encoding:'utf8',windowsHide:true});
 assert.equal(audit.status,0,audit.stderr);const original=JSON.parse(audit.stdout);
 const actual=built.notes.filter(n=>!n.tied).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
 const sorted=a=>a.map(JSON.stringify).sort();assert.deepEqual(sorted(actual),sorted(original.notes));
});
test('tutte le parti si costruiscono senza avvisi',()=>{
 const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
 try{buildFull(song,identityAb);song.parts.forEach(p=>buildPart(song,p,identityAb));}finally{console.warn=old;}
 assert.deepEqual(warnings,[]);
});
test('VexFlow mantiene le figure fino alle semifuse',()=>{
 const {VF_DUR}=require('../../lib/notation.ts');const {Voice,GhostNote}=require('vexflow');
 const voice=new Voice('4/4').setMode(Voice.Mode.SOFT);
 voice.addTickables([0.25,0.5,0.75,1.5].map(d=>new GhostNote({duration:VF_DUR[d]})));
 assert.equal(voice.getTicksUsed().value()/voice.getTotalTicks().value(),3/16);
});
