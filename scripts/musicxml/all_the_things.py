"""Lead sheet fornito: melodia originale e accompagnamento leggero aggiunto."""
import json
from fractions import Fraction as Q
from pathlib import Path
from import_musescore import load_score, STEPS
from battisti_adele import midi, assign_fingers, encode

SOURCE = 'all-the-things-you-are-lead-sheet.mxl'
QUALITIES = {'minor-seventh': ('m7', [0,3,10]), 'major-seventh': ('maj7',[0,4,11]),
             'dominant': ('7',[0,4,10]), 'half-diminished': ('m7b5',[0,3,6,10]),
             'diminished': ('dim',[0,3,6])}
NAMES = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B']


def build(source):
    root = load_score(source)
    measures = root.find('part').findall('measure')
    assert len(measures) == 36 and len(root.findall('part')) == 1
    all_notes, rows, raw_events, current = [], [], [], None
    divisions = 1
    for i, measure in enumerate(measures):
        divisions = int(measure.findtext('attributes/divisions', str(divisions)))
        cursor = last = Q(0)
        events, changes = [], []
        for el in measure:
            if el.tag == 'harmony':
                alter = int(el.findtext('root/root-alter','0'))
                name = el.findtext('root/root-step') + ('#'*alter if alter > 0 else 'b'*-alter)
                pc = (STEPS[el.findtext('root/root-step')] + alter) % 12
                suffix, intervals = QUALITIES[el.findtext('kind')]
                intervals = list(intervals)
                for degree in el.findall('degree'):
                    assert degree.findtext('degree-value') == '5' and degree.findtext('degree-alter') == '1'
                    suffix += '#5'
                    intervals.append(8)
                # Posizioni chiuse sotto Do4; quinta omessa negli accordi di settima non alterati.
                pitches = sorted({48+(pc+step)%12 for step in intervals})
                changes.append((cursor+Q(int(el.findtext('offset','0'))*4,divisions), name+suffix, pitches))
            elif el.tag == 'note':
                assert el.find('grace') is None and el.find('chord') is None
                duration = Q(int(el.findtext('duration'))*4,divisions)
                pitch = el.find('pitch')
                notes = []
                if pitch is not None:
                    alter = int(pitch.findtext('alter','0'))
                    name = pitch.findtext('step') + ('#'*alter if alter > 0 else 'b'*-alter) + pitch.findtext('octave')
                    ties = {e.attrib['type'] for e in el.findall('tie')}
                    note = dict(pitch=name, midi=midi(name), hand='R', absolute=i*16+cursor, duration=duration,
                                tie='start' in ties, stop='stop' in ties)
                    all_notes.append(note)
                    notes.append(note)
                events.append(dict(duration=duration, notes=notes, tuplet=el.find('time-modification') is not None,
                                   ts=el.find("notations/tuplet[@type='start']") is not None,
                                   te=el.find("notations/tuplet[@type='stop']") is not None))
                cursor += duration
        assert cursor == 16
        if not changes or changes[0][0] > 0:
            assert current is not None
            changes.insert(0,(Q(0),*current))
        lh = []
        for j,(at,chord,pitches) in enumerate(changes):
            end = changes[j+1][0] if j+1<len(changes) else Q(16)
            notes=[]
            for p in pitches:
                note=dict(pitch=NAMES[p%12]+str(p//12-1), midi=p, hand='L', absolute=i*16+at,
                          duration=end-at, tie=False, stop=False)
                notes.append(note)
                all_notes.append(note)
            lh.append(dict(duration=end-at,notes=notes))
        current=changes[-1][1:]
        rows.append(dict(sourceNumber=i+1,chords=[c for _,c,_ in changes],chordOffsets=[int(at) for at,_,_ in changes]))
        raw_events.append((events,lh))
    for hand in ('R','L'):
        assign_fingers(all_notes,hand)
    for row,(rh,lh) in zip(rows,raw_events):
        row['rh'],row['rf']=encode(rh)
        row['lh'],row['lf']=encode(lh)
    parts=[]
    for start,end,title in [(0,8,'A1'),(8,16,'A2'),(16,24,'B · ponte'),(24,36,'A3 · conclusione')]:
        parts.append(dict(id=len(parts)+1,title=title,subtitle=f'Battute {start+1}–{end}',firstMeasure=start+1,
                          tempo=164,focus='Melodia e accompagnamento leggero',
                          tips=['Diteggiature proposte nella tonalità originale.','Suona gli accordi della sinistra piano, lasciando emergere la melodia.'],measures=rows[start:end]))
    return dict(slug='all-the-things-you-are-musescore',title='All the Things You Are',composer='Jerome Kern',collection='musescore',
                credit='Melodia e sigle di accordo dal lead sheet fornito. Accompagnamento leggero e diteggiature proposti per lo studio, aggiunti e assenti nella fonte.',
                mode='major',baseKey='Ab',videoKey='Ab',beats=4,swing=False,
                progression=list(dict.fromkeys(c for row in rows for c in row['chords'])),
                fullTips=['36 battute in 4/4, armatura di La♭ maggiore. Forma A1 (1–8), A2 (9–16), B (17–24), A3 (25–36). Tempo della fonte: semiminima = 164; riducilo per lo studio.',
                          'La melodia, le pause, la terzina di semiminime alla battuta 14 e le legature provengono dal file fornito.',
                          'Accompagnamento aggiunto: accordi compatti di tre o quattro note sotto Do4, tenuti fino al cambio armonico, con uno o due attacchi per battuta. Negli accordi di settima non alterati è omessa la quinta; sono conservate la quinta diminuita nei semidiminuiti e quella aumentata nel Do7♯5 della battuta 24.',
                          'Diteggiature proposte per entrambe le mani, coordinate sulle note legate. La sinistra deve restare più leggera della destra.',
                          'Il D.C. finale indica il ritorno all’inizio: il percorso è presentato una volta; usa la ripetizione del lettore per eseguire altri giri. Non è stato aggiunto materiale melodico oltre la fonte.',
                          'Il file non richiede swing: sono conservati i valori scritti. Puoi attivare lo swing nel lettore come scelta interpretativa.'],
                links=[dict(label='Guarda il reel su Facebook',url='https://www.facebook.com/reel/1289566800023820'),
                       dict(label='Scarica il lead sheet originale (.mxl)',url='/scores/musescore/'+SOURCE)],parts=parts)


if __name__ == '__main__':
    source=Path('public/scores/musescore')/SOURCE
    song=build(source)
    Path('lib/songs/musescore/all-the-things-you-are.ts').write_text('// Lead sheet fornito; accompagnamento e diteggiature aggiunti.\nimport type { Song } from "../../score";\n\nexport const allTheThingsYouAreMusescore: Song = '+json.dumps(song,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
    print('Importate 36 battute, 4 parti; accompagnamento leggero e diteggiature proposte.')
