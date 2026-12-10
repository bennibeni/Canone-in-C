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
const { crazyLittleThingCalledLoveMusescore: song } = require('../../lib/songs/musescore/crazy-little-thing-called-love.ts');
const identityAb = { ...KEYS.find((k) => k.id === 'D'), shift: 0, semis: 0 };
const built = buildFull(song, identityAb);
const source = path.resolve(__dirname, '../../public/scores/musescore/crazy-little-thing-called-love-queen.mxl');





test('catalogo, struttura e sorgente',()=>{
 const {FROM_MUSESCORE}=require('../../lib/songs/index.ts');
 assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
 assert.equal(keyTonic(song,'D'),'D');assert.equal(built.measureCount,60);
 assert.equal(built.length,960);assert.ok(song.parts.every(p=>p.tempo===140));assert.equal(song.swing,true);
 assert.deepEqual(built.labels,Array.from({length:60},(_,i)=>String(i+1)));
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'82b8f4d07fe39f6a14806bbd8acaf414534148afcdb29fc26dc6d5975f29232f');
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
test('accordi con basso e cambi armonici rispettano gli attacchi originali',()=>{
 const rows=song.parts.flatMap(p=>p.measures);
 assert.deepEqual(rows[0].chords,['D/A']);
 assert.deepEqual(rows[7].chords,['G7/C','C','G/B','G']);
 assert.deepEqual(rows[7].chordOffsets,[0,4,8,12]);
 assert.deepEqual(rows[35].chords,['F5','N.C.']);
 assert.deepEqual(rows[38].chords,['E']);
 assert.deepEqual(rows[38].chordOffsets,[0]);
 assert.ok(rows.every(m=>m.chords.length===m.chordOffsets.length));
});
