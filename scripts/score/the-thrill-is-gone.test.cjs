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
const { theThrillIsGoneMusescore: song } = require('../../lib/songs/musescore/the-thrill-is-gone.ts');
const identityAb = { ...KEYS.find((k) => k.id === 'E'), shift: 0, semis: 0 };
const built = buildFull(song, identityAb);
const source = path.resolve(__dirname, '../../public/scores/musescore/the-thrill-is-gone.mxl');



test('catalogo, armonia e ripetizione del giro',()=>{
 const {FROM_MUSESCORE}=require('../../lib/songs/index.ts');
 assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
 assert.equal(keyTonic(song,'E'),'C#');assert.equal(built.measureCount,24);
 assert.equal(built.length,384);assert.ok(song.parts.every(p=>p.tempo===100));
 assert.deepEqual(built.labels,[...Array.from({length:12},(_,i)=>String(i+1)),...Array.from({length:12},(_,i)=>String(i+1))]);
 assert.deepEqual(song.parts[0].measures.map(m=>m.chords[0]),['C#m','C#m','C#m','C#m','F#m','F#m','C#m','C#m','A7','G#7','C#m','C#m']);
 assert.deepEqual(song.parts[0].measures[11].chords,['C#m','G#7']);
 assert.deepEqual(song.parts[0].measures[11].chordOffsets,[0,8]);
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'84f096db440c23959947045e78bb51c72eacccc89280b775440c2a9ae0419720');
});
test('note e durate coincidono con il MusicXML lungo il ritornello',()=>{
 const order=JSON.stringify([...Array(12).keys(),...Array(12).keys()]);
 const audit=spawnSync(process.env.PYTHON||'python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source,'--order',order],{encoding:'utf8',windowsHide:true});
 assert.equal(audit.status,0,audit.stderr);const original=JSON.parse(audit.stdout);
 const actual=built.notes.filter(n=>!n.tied).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
 const sorted=a=>a.map(JSON.stringify).sort();assert.deepEqual(sorted(actual),sorted(original.notes));
});
test('parti costruibili senza avvisi',()=>{
 const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
 try{buildFull(song,identityAb);song.parts.forEach(p=>buildPart(song,p,identityAb));}finally{console.warn=old;}
 assert.deepEqual(warnings,[]);
});
