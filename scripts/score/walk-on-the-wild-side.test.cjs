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
const { walkOnTheWildSideMusescore: song } = require('../../lib/songs/musescore/walk-on-the-wild-side.ts');
const identityAb = { ...KEYS.find((k) => k.id === 'C'), shift: 0, semis: 0 };
const built = buildFull(song, identityAb);
const source = path.resolve(__dirname, '../../public/scores/musescore/walk-on-the-wild-side-lou-reed.mxl');





const range=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const order=[...range(0,62),...range(26,35),...range(62,90)];
test('catalogo, percorso interpretato e sorgente originale',()=>{
 const {FROM_MUSESCORE}=require('../../lib/songs/index.ts');
 assert.equal(FROM_MUSESCORE.filter(s=>s.slug===song.slug).length,1);
 assert.equal(keyTonic(song,'C'),'C');assert.equal(built.measureCount,99);
 assert.equal(built.length,1584);assert.ok(song.parts.every(p=>p.tempo===94));
 assert.deepEqual(built.labels,order.map(i=>String(i+1)));
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'ab9a67bafcd195e62f927d935cedff4199251822a4c8d464d7df53d031cc583e');
 assert.ok(song.fullTips.some(t=>t.includes('incoerenti')));
});
test('melodia e due mani del piano coincidono con le due parti MusicXML',()=>{
 let expected=[];
 for(const part of ['P1','P2']){
  const audit=spawnSync(process.env.PYTHON||'python',[path.resolve(__dirname,'../musicxml/audit_mxl.py'),source,'--part',part,'--order',JSON.stringify(order)],{encoding:'utf8',windowsHide:true});
  assert.equal(audit.status,0,audit.stderr);expected.push(...JSON.parse(audit.stdout).notes);
 }
 const actual=built.notes.filter(n=>!n.tied).map(n=>[n.midi,Math.round(n.start*180),Math.round((n.hold??n.dur)*180),n.hand]);
 const sorted=a=>a.map(JSON.stringify).sort();assert.deepEqual(sorted(actual),sorted(expected));
 assert.ok(built.notes.some(n=>n.voice===2));
});
test('testo delle strofe e accordi sono conservati',()=>{
 const rows=song.parts.flatMap(p=>p.measures);
 const verses=rows.filter(m=>m.sourceNumber===27);
 assert.ok(verses[0].lyrics[0].includes('Candy'));assert.ok(verses[1].lyrics[0].includes('Sugar'));
 assert.deepEqual(rows[0].chords,['C']);assert.deepEqual(rows[1].chords,['F6']);
});
test('tutte le parti si costruiscono senza avvisi',()=>{
 const warnings=[],old=console.warn;console.warn=(...args)=>warnings.push(args.join(' '));
 try{buildFull(song,identityAb);song.parts.forEach(p=>buildPart(song,p,identityAb));}finally{console.warn=old;}
 assert.deepEqual(warnings,[]);
});
