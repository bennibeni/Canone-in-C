"""Importa le due parti del file Yesterday fornito, con diteggiature proposte."""
import json
from fractions import Fraction as Q
from pathlib import Path
from import_musescore import load_score
from battisti_adele import midi, assign_fingers, encode

SOURCE='yesterday-duo.mxl'
ORDER=list(range(10))+list(range(3,10))+list(range(10,29))


def build(source):
    root=load_score(source)
    parts=root.findall('part')
    assert len(parts)==2 and all(len(p.findall('measure'))==29 for p in parts)
    notes, boundaries, lengths=[],{'R':set(),'L':set()},[]
    for part,hand in zip(parts,['R','L']):
        measures=part.findall('measure')
        opened,offset,divisions={},Q(0),1
        for played,index in enumerate(ORDER):
            measure=measures[index]
            divisions=int(measure.findtext('attributes/divisions',str(divisions)))
            cursor=last=maximum=Q(0)
            for el in measure:
                if el.tag in ('backup','forward'):
                    cursor+=Q(int(el.findtext('duration'))*4,divisions)*(1 if el.tag=='forward' else -1)
                if el.tag!='note':continue
                assert el.find('grace') is None
                duration=Q(int(el.findtext('duration','0'))*4,divisions)
                start=last if el.find('chord') is not None else cursor
                if el.find('chord') is None:cursor+=duration
                last,maximum=start,max(maximum,start+duration)
                pitch=el.find('pitch')
                if pitch is None:continue
                alter=int(pitch.findtext('alter','0'))
                name=pitch.findtext('step')+('#'*alter if alter>0 else 'b'*-alter)+pitch.findtext('octave')
                at=offset+start
                boundaries[hand].update((at,at+duration))
                voice=el.findtext('voice','1')
                key=(voice,midi(name))
                ties={t.attrib['type'] for t in el.findall('tie')}
                if 'stop' in ties:
                    if key not in opened:
                        candidates=[k for k,n in opened.items() if k[1]==midi(name) and n['absolute']+n['duration']==at]
                        assert len(candidates)==1,(index,name)
                        oldkey=candidates[0]
                    else:oldkey=key
                    note=opened.pop(oldkey)
                    assert note['absolute']+note['duration']==at
                    note['duration']+=duration
                else:
                    note=dict(pitch=name,midi=midi(name),hand=hand,absolute=at,duration=duration,stop=False)
                    notes.append(note)
                if 'start' in ties:opened[key]=note
            assert maximum==(2 if played==0 else 16),(index,maximum)
            if hand=='R':lengths.append(maximum)
            else:assert maximum==lengths[played]
            offset+=maximum
        assert not opened
    # Unisoni simultanei fra le voci: un solo tasto, tenuto per la durata maggiore.
    unique={}
    for note in notes:
        key=note['hand'],note['absolute'],note['midi']
        if key not in unique or note['duration']>unique[key]['duration']:unique[key]=note
    notes=list(unique.values())
    for hand in ('R','L'):assign_fingers(notes,hand)
    rows,offset=[],Q(0)
    for i,(index,length) in enumerate(zip(ORDER,lengths)):
        row=dict(sourceNumber=index+1,chords=[])
        if length!=16:row['duration']=int(length)
        for hand,field,ff in [('R','rh','rf'),('L','lh','lf')]:
            selected=[n for n in notes if n['hand']==hand and n['absolute']<offset+length and n['absolute']+n['duration']>offset]
            cuts=sorted({offset,offset+length}|{x for x in boundaries[hand] if offset<=x<=offset+length})
            events=[]
            for a,b in zip(cuts,cuts[1:]):
                active=sorted([n for n in selected if n['absolute']<=a<n['absolute']+n['duration']],key=lambda n:n['midi'])
                events.append(dict(duration=b-a,notes=[dict(n,tie=n['absolute']+n['duration']>b) for n in active]))
            row[field],row[ff]=encode(events)
        row['_ties']=any(n['absolute']<offset+length<n['absolute']+n['duration'] for n in notes)
        rows.append(row)
        offset+=length
    sections,i=[],0
    # Raggruppamenti fedeli alla navigazione; un taglio viene prolungato se una nota è legata.
    while i<len(rows):
        end=min(i+8,len(rows))
        while end<len(rows) and rows[end-1]['_ties']:end+=1
        chunk=[{k:v for k,v in row.items() if not k.startswith('_')} for row in rows[i:end]]
        sections.append(dict(id=len(sections)+1,title='Conclusione' if end==len(rows) else f'Parte {len(sections)+1}',
                             subtitle=f"Battute originali {chunk[0]['sourceNumber']}–{chunk[-1]['sourceNumber']}",firstMeasure=chunk[0]['sourceNumber'],
                             tempo=80,**({'pickup':True} if i==0 else {}),focus='Melodia e accompagnamento jazz',
                             tips=['Diteggiature proposte per lo studio nella tonalità originale.','Tieni le note legate mentre le altre dita eseguono le voci interne.'],measures=chunk))
        i=end
    return dict(slug='yesterday-musescore',title='Yesterday · Jazzy Yesterday',composer='The Beatles',collection='musescore',
                credit='Arrangiamento «Jazzy Yesterday» dal file fornito, che riporta The Jazz Lovers e www.sheetmusiclibrary.website. Diteggiature proposte per entrambe le mani.',
                mode='major',baseKey='F',videoKey='F',beats=4,swing=False,progression=[],
                fullTips=['29 misure scritte in Fa maggiore, 4/4. Il levare iniziale dura una croma. Le due parti della fonte sono assegnate a destra e sinistra.',
                          'Il metronomo stampato indica semiminima = 80: è il tempo adottato, rispetto a un precedente evento MIDI a 120 presente nella prima misura.',
                          'La ripetizione esplicita 4–10 è sviluppata due volte: 1–10, 4–10, poi 11–29, per 36 misure eseguite. La fonte marca «2» alla 11 senza delimitare una prima volta; non sono inventati salti assenti.',
                          'Note, pause e accompagnamento provengono dal file. Le note tenute sono conservate anche quando passano fra voci; gli unisoni simultanei sono un solo tasto, tenuto per la durata maggiore.',
                          'Diteggiature proposte per entrambe le mani, coordinate fra le voci simultanee. Le note legate mantengono lo stesso dito e non si ribattono.',
                          'Il ritardando dalla battuta 27 e le altre indicazioni espressive vanno interpretati manualmente. Non sono aggiunte sigle di accordo assenti dalla fonte.'],
                links=[dict(label='Scarica lo spartito originale (.mxl)',url='/scores/musescore/'+SOURCE)],parts=sections)


if __name__=='__main__':
    song=build(Path('public/scores/musescore')/SOURCE)
    Path('lib/songs/musescore/yesterday.ts').write_text('// Dal file duo fornito; diteggiature proposte.\nimport type { Song } from "../../score";\n\nexport const yesterdayMusescore: Song = '+json.dumps(song,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
    print(json.dumps(dict(measures=36,parts=len(song['parts']))))
