"""Importa l'arrangiamento facile fornito, conservando levare e acciaccature."""
import json
from fractions import Fraction as Q
from pathlib import Path
from import_musescore import load_score
from battisti_adele import midi, assign_fingers, encode

SOURCE = 'nocturne-in-e-flat-major-op-9-no-2-easy.mxl'


def build(source):
    root = load_score(source)
    measures = root.find('part').findall('measure')
    assert len(measures) == 65 and len(root.findall('part')) == 1
    assert measures[0].findtext('attributes/key/fifths') == '-3'
    rows, all_notes, event_rows = [], [], []
    divisions, offset = 1, Q(0)
    for i, measure in enumerate(measures):
        divisions = int(measure.findtext('attributes/divisions', str(divisions)))
        cursor = last = maximum = Q(0)
        groups, pending = {}, {'R': [], 'L': []}
        for el in measure:
            if el.tag in ('backup','forward'):
                cursor += Q(int(el.findtext('duration'))*4,divisions)*(1 if el.tag=='forward' else -1)
            if el.tag != 'note':
                continue
            hand = 'R' if el.findtext('staff','1') == '1' else 'L'
            pitch = el.find('pitch')
            name = None
            if pitch is not None:
                alter = int(pitch.findtext('alter','0'))
                name = pitch.findtext('step')+('#'*alter if alter>0 else 'b'*-alter)+pitch.findtext('octave')
            if el.find('grace') is not None:
                assert name is not None
                pending[hand].append(name)
                continue
            duration = Q(int(el.findtext('duration'))*4,divisions)
            at = last if el.find('chord') is not None else cursor
            if el.find('chord') is None:
                cursor += duration
            last, maximum = at, max(maximum,at+duration)
            key = hand, at
            if key not in groups:
                groups[key] = dict(duration=duration, notes=[], graces=[])
            event = groups[key]
            assert event['duration'] == duration
            ties = {e.attrib['type'] for e in el.findall('tie')}
            if name is not None:
                note = dict(pitch=name,midi=midi(name),absolute=offset+at,duration=duration,
                            hand=hand,tie='start' in ties,stop='stop' in ties)
                event['notes'].append(note)
                all_notes.append(note)
            for j, grace in enumerate(pending[hand]):
                note=dict(pitch=grace,midi=midi(grace),absolute=offset+at-Q(len(pending[hand])-j,4),
                          duration=Q(1,4),hand=hand,stop=False)
                assert note['absolute']>=0
                all_notes.append(note)
                event['graces'].append(note)
            pending[hand]=[]
        assert not any(pending.values())
        assert maximum == (4 if i==0 else 12), (i,maximum)
        row=dict(sourceNumber=i+1,chords=[],beats=3)
        if maximum!=12:
            row['duration']=int(maximum)
        fields={}
        for hand, field in [('R','rh'),('L','lh')]:
            events, at=[],Q(0)
            for (h,start),event in sorted(groups.items()):
                if h!=hand:
                    continue
                assert start>=at
                if start>at:
                    events.append(dict(duration=start-at,notes=[]))
                event['notes'].sort(key=lambda n:n['midi'])
                events.append(event)
                at=start+event['duration']
            if at<maximum:
                events.append(dict(duration=maximum-at,notes=[]))
            fields[field]=events
        row['_ties']=any(n['tie'] and n['absolute']+n['duration']==offset+maximum
                         for n in all_notes if n['hand'] in ('R','L') and 'tie' in n)
        event_rows.append(fields)
        rows.append(row)
        offset+=maximum
    for hand in ('R','L'):
        assign_fingers(all_notes,hand)
    for row,fields in zip(rows,event_rows):
        for field,ff,gf in [('rh','rf','rgf'),('lh','lf','lgf')]:
            tokens,fingers,small=[],[],[]
            for event in fields[field]:
                text,fs=encode([event])
                if event.get('graces'):
                    text=','.join(n['pitch'] for n in event['graces'])+'~'+text
                    small.extend(str(n['finger']) for n in event['graces'])
                tokens.append(text)
                if fs:
                    fingers.append(fs)
            row[field],row[ff]=' '.join(tokens),' '.join(fingers)
            if small:
                row[gf]=' '.join(small)
    parts,i=[],0
    while i<len(rows):
        end=min(i+8,len(rows))
        while end<len(rows) and rows[end-1]['_ties']:
            end+=1
        chunk=[{k:v for k,v in row.items() if not k.startswith('_')} for row in rows[i:end]]
        parts.append(dict(id=len(parts)+1,title='Conclusione' if end==len(rows) else f'Parte {len(parts)+1}',
                          subtitle=f'Battute {i+1}–{end}',firstMeasure=i+1,tempo=110,
                          **({'pickup':True} if i==0 else {}),focus='Melodia cantabile e accompagnamento originale',
                          tips=['Diteggiature proposte per lo studio nella tonalità originale.',
                                'Lascia emergere la melodia e mantieni leggera la sinistra. Riduci il tempo nei passaggi ornamentali.'],measures=chunk))
        i=end
    return dict(slug='nocturne-op-9-no-2-easy-musescore',title='Notturno op. 9 n. 2 · facile',
                composer='Frédéric Chopin · arr. Murilo Pedroza',collection='musescore',
                credit='Note, ritmi e accompagnamento dall’arrangiamento facile fornito di Murilo Pedroza; diteggiature proposte per entrambe le mani.',
                mode='major',baseKey='Eb',videoKey='Eb',beats=3,swing=False,progression=[],
                fullTips=['Arrangiamento facile in Mi♭ maggiore, scritto in 3/4. Andante, semiminima = 110, come nel file fornito.',
                          '65 misure, con levare iniziale di una semiminima. Conservati accompagnamento, pause, legature e i due gruppi di tre acciaccature alle battute 6 e 50.',
                          'Diteggiature proposte per entrambe le mani, incluse le acciaccature. 1 = pollice, 5 = mignolo. Le note legate mantengono lo stesso dito e non si ribattono.',
                          'Studia lentamente la destra cantabile e tieni morbido l’accompagnamento della sinistra. Le dinamiche espressive vanno curate durante lo studio.',
                          'Il file originale scaricabile conserva l’arrangiamento fornito. Non sono state aggiunte sigle di accordo o parti assenti dalla fonte.'],
                links=[dict(label='Scarica lo spartito originale (.mxl)',url='/scores/musescore/'+SOURCE)],parts=parts)


if __name__=='__main__':
    song=build(Path('public/scores/musescore')/SOURCE)
    Path('lib/songs/musescore/nocturne-op-9-no-2-easy.ts').write_text('// Dal MusicXML fornito; diteggiature proposte.\nimport type { Song } from "../../score";\n\nexport const nocturneEasyMusescore: Song = '+json.dumps(song,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
    print(json.dumps(dict(measures=65,parts=len(song['parts']))))
