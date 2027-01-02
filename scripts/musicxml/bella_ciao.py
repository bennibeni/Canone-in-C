"""Importa la versione lenta fornita, aggiungendo solo diteggiature proposte."""
import json
from fractions import Fraction as Q
from pathlib import Path
from import_musescore import read
from battisti_adele import midi, assign_fingers

SOURCE='bella-ciao-sad-and-slow-piano-version-arranged-by-rafal-piwowarczuk-la-casa-de-papel.mxl'


def build(source):
    measures,key,tempo=read(source)
    assert len(measures)==41 and key=='G' and tempo==65
    all_notes,refs,rows=[],[],[]
    for i,m in enumerate(measures):
        assert m['duration']==16
        row=dict(sourceNumber=m['number'],chords=[],rh=m['rh'],lh=m['lh'])
        tied=False
        for field,hand,ff in [('rh','R','rf'),('lh','L','lf')]:
            at=Q(i*16)
            groups=[]
            for token in m[field].split():
                names,duration=token.split(':')
                duration=Q(duration)
                group=[]
                if names!='r':
                    for p in names.split('+'):
                        name=p.rstrip('_')
                        note=dict(pitch=name,midi=midi(name),absolute=at,duration=duration,hand=hand,stop=False)
                        # Una continuazione segue una nota omonima con legatura aperta.
                        previous=[n for n in all_notes if n['hand']==hand and n['midi']==note['midi'] and n.get('tie') and n['absolute']+n['duration']==at]
                        note['stop']=bool(previous)
                        note['tie']=p.endswith('_')
                        all_notes.append(note)
                        group.append(note)
                        tied=tied or (note['tie'] and at+duration==(i+1)*16)
                    groups.append(group)
                at+=duration
            assert at==(i+1)*16
            refs.append((row,ff,groups))
        row['_ties']=tied
        rows.append(row)
    for hand in ('R','L'):assign_fingers(all_notes,hand)
    for row,ff,groups in refs:
        row[ff]=' '.join('/'.join(str(n['finger']) for n in group) for group in groups)
    sections,i=[],0
    titles=['Introduzione delicata','Tema','Crescendo','Sezione intensa','Ripresa e conclusione']
    while i<len(rows):
        end=len(rows) if i>=32 else min(i+8,len(rows))
        while end<len(rows) and rows[end-1]['_ties']:end+=1
        chunk=[{k:v for k,v in row.items() if not k.startswith('_')} for row in rows[i:end]]
        sections.append(dict(id=len(sections)+1,title=titles[len(sections)] if len(sections)<len(titles) else 'Conclusione',
                             subtitle=f'Battute {i+1}–{end}',firstMeasure=i+1,tempo=tempo,
                             focus='Melodia e arpeggi della fonte',tips=['Diteggiature proposte nella tonalità originale.','Tieni leggera la sinistra e lascia cantare la melodia.'],measures=chunk))
        i=end
    return dict(slug='bella-ciao-musescore',title='Bella ciao · lenta',composer='Tradizionale · arr. Rafal Piwowarczuk',collection='musescore',
                credit='Versione lenta dall’arrangiamento fornito di Rafal Piwowarczuk. Note e accompagnamento originali del file; diteggiature proposte per entrambe le mani.',
                mode='minor',baseKey='E',videoKey='E',beats=4,swing=False,progression=[],
                fullTips=['41 battute in Mi minore, 4/4, semiminima = 65. Versione lenta e malinconica dell’arrangiamento fornito.',
                          'Sono conservati melodia, arpeggi, pause e legature. Le altezze seguono i dati sonori del MusicXML, anche nei passaggi con indicazioni d’ottava.',
                          'Diteggiature proposte per entrambe le mani nella tonalità originale. Le note legate mantengono lo stesso dito e non si ribattono.',
                          'La sinistra è in pausa nella prima battuta; la melodia entra dopo due movimenti e mezzo. Non si tratta di un levare: la misura conserva tutti i quattro movimenti.',
                          'La fonte passa da piano a mezzoforte, forte e fortissimo, poi torna piano. Cura queste dinamiche nello studio; il ritardando dalla battuta 38 va eseguito manualmente.',
                          'Nei salti ampi sposta la mano rilassata, senza cercare di mantenere aperte le dita. Il file originale resta disponibile per il confronto.'],
                links=[dict(label='Scarica lo spartito originale (.mxl)',url='/scores/musescore/'+SOURCE)],parts=sections)


if __name__=='__main__':
    song=build(Path('public/scores/musescore')/SOURCE)
    Path('lib/songs/musescore/bella-ciao.ts').write_text('// Dal MusicXML fornito; diteggiature proposte.\nimport type { Song } from "../../score";\n\nexport const bellaCiaoMusescore: Song = '+json.dumps(song,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
    print(json.dumps(dict(measures=41,parts=len(song['parts']))))
