"""Trascrizione delle sole due pagine PNG fornite, arrangiamento McGahee."""
import json
from copy import deepcopy
from fractions import Fraction as Q
from pathlib import Path
from battisti_adele import assign_fingers, midi

CHORDS = {
    'F': 'F3+A3+C4', 'Em': 'E3+G3+B3', 'A7': 'C#3+G3+A3',
    'Dm': 'D3+F3+A3', 'Bb': 'Bb2+D3+F3', 'Bdim': 'B2+D3+F3',
    'D7': 'F#3+C4+D4', 'Gm': 'G3+Bb3+D4', 'C7': 'E3+Bb3+C4',
    'Am': 'E3+A3+C4', 'Gmi': 'D3+G3+Bb3', 'Bbi': 'D3+F3+Bb3', 'G': 'D3+G3+B3',
    'E': 'E3+G#3+B3',
}


def bar(chords, rh, bass=None):
    bass = bass or chords
    if len(bass) == 1:
        bass = bass * 4
    elif len(bass) == 2:
        bass = [bass[0], bass[0], bass[1], bass[1]]
    return dict(chords=chords, chordOffsets=[0] if len(chords) == 1 else [0, 8],
                rh=rh, lh=' '.join(CHORDS[c]+':4' for c in bass))


def build():
    a = bar(['F'], 'Ab4~A4:2 C5_:6 C5:8')
    b = bar(['Em', 'A7'], 'Ab4~A4:2 G4_:6 G4:8')
    c = bar(['Dm'], 'r:2 A4:6 D5:4 A4:2 G4_:2')
    d = bar(['Bb', 'Bdim'], 'G4:12 F4:2 G4:2')
    e = bar(['F', 'D7'], 'A4:4 C5:4 E5:2 D5:6')
    f = bar(['Gm', 'C7'], 'Bb4:2 D5:6 A4:4 G4:4')
    bridge = bar(['Dm', 'Gm'], 'r:2 D4:4 F4:2 G4:4 A4:4', ['Dm', 'Gmi'])
    rows = [a, b, c, d, e, f,
            bar(['Am', 'D7'], 'C5:16'),
            bar(['Gm', 'C7'], 'D5:2 D5:2 D5:2 G#4:8 r:2'),
            a, b, c, d, e,
            bar(['Gm', 'C7'], 'Bb4:2 D4:6 G4:4 G4:2 F4_:2', ['Gmi', 'C7']),
            bar(['F'], 'F4:16'),
            bar(['Em', 'A7'], 'G4:8 G4:8'),
            bridge,
            bar(['Dm', 'Bb'], 'F4:4 D4:2 F4_:2 F4:8', ['Dm', 'Bbi']),
            bridge,
            bar(['Dm', 'G'], 'C5:4 A4:2 B4_:2 B4:8'),
            bar(['Dm', 'G'], 'r:2 D4:4 F4:2 G4:4 A4:4'),
            bar(['Dm', 'E'], 'C5:4 D5:2 E5:8 D5:2'),
            bar(['Am', 'D7'], 'C5:4 A4:4 C5:4 C5:4'),
            bar(['Gm', 'C7'], 'A4:2 G4_:2 G4:8 G#4:4'),
            a, b, c, d, e,
            bar(['Gm', 'C7'], 'Bb4:2 D4:6 A4:4 A4:4'),
            dict(chords=['F'], chordOffsets=[0], rh='E4_+G4:2 E4_+F4_:2 E4+F4:12', lh='F3+A3+C4:8 F1:8')]
    rows = [deepcopy(row) for row in rows]
    notes, opened, refs = [], {}, []
    for i, row in enumerate(rows):
        row['sourceNumber'] = i + 1
        for field, hand, ff, gf in [('rh', 'R', 'rf', 'rgf'), ('lh', 'L', 'lf', 'lgf')]:
            groups, small, at = [], [], Q(i * 16)
            for token in row[field].split():
                pitches, duration = token.split(':')
                duration = Q(duration)
                if pitches == 'r':
                    at += duration
                    continue
                if '~' in pitches:
                    grace, pitches = pitches.split('~')
                    note = dict(absolute=max(Q(0), at-Q(1,4)), duration=Q(1,4), midi=midi(grace), hand=hand, stop=False)
                    notes.append(note)
                    small.append(note)
                group = []
                for pitch in pitches.split('+'):
                    tie = pitch.endswith('_')
                    name = pitch.rstrip('_')
                    key = hand, name
                    if key in opened:
                        note = opened[key]
                        assert note['absolute'] + note['duration'] == at
                        note['duration'] += duration
                    else:
                        note = dict(absolute=at, duration=duration, midi=midi(name), hand=hand, stop=False)
                        notes.append(note)
                    group.append(note)
                    if tie:
                        opened[key] = note
                    else:
                        opened.pop(key, None)
                groups.append(group)
                at += duration
            assert at == (i + 1) * 16, (i+1, field, at)
            refs.append((row, ff, gf, groups, small))
    assert not opened
    for hand in ('R', 'L'):
        assign_fingers(notes, hand)
    for row, ff, gf, groups, small in refs:
        row[ff] = ' '.join('/'.join(str(n['finger']) for n in group) for group in groups)
        if small:
            row[gf] = ' '.join(str(n['finger']) for n in small)
    parts = []
    for start, end, title in [(0,8,'Tema · prima frase'), (8,16,'Tema · seconda frase'),
                              (16,24,'Ponte'), (24,31,'Ripresa e finale')]:
        parts.append(dict(id=len(parts)+1, title=title, firstMeasure=start+1,
                          subtitle=f'Battute {start+1}–{end}', tempo=80,
                          focus='Melodia swing e accordi alla sinistra',
                          tips=['Le diteggiature sono proposte per lo studio nella tonalità originale.',
                                'Gli accordi della sinistra procedono in semiminime; mantieni la melodia morbida.'],
                          measures=rows[start:end]))
    return dict(slug='georgia-on-my-mind-musescore', title='Georgia On My Mind',
                composer='Hoagy Carmichael · arr. Diane M. McGahee', collection='musescore',
                credit='Trascritto dalle due pagine fornite, arrangiamento di Diane M. McGahee. Diteggiature proposte per entrambe le mani, assenti nelle immagini.',
                mode='major', baseKey='F', videoKey='F', beats=4, swing=True,
                progression=['F','Em','A7','Dm','Bb','Bdim','D7','Gm','C7','Am','G','E'],
                fullTips=['31 battute in Fa maggiore, 4/4. Indicazione della fonte: Swing – Jazz, semiminima = 80.',
                          'Diteggiature proposte per entrambe le mani, comprese le acciaccature La♭–La. 1 = pollice, 5 = mignolo.',
                          'Conservate le legature fra battute e il bicordo finale Mi–Fa. Le acciaccature precedono la nota principale senza aggiungere movimenti alla battuta.',
                          'La corona e l’arpeggio alla battuta 24 e il ritardando finale vanno interpretati manualmente; gli accordi sono riprodotti insieme.',
                          'L’indicazione 8va posta sotto l’ultima nota del basso è resa un’ottava sotto: Fa1 sonoro, rispetto al Fa2 scritto.',
                          'Le immagini originali sono disponibili nei collegamenti. Questo arrangiamento è distinto dalla versione nella sezione Standards.'],
                links=[dict(label='Spartito originale · pagina 1', url='/scores/musescore/georgia-on-my-mind-page1.png'),
                       dict(label='Spartito originale · pagina 2', url='/scores/musescore/georgia-on-my-mind-page2.png')], parts=parts)


if __name__ == '__main__':
    song = build()
    target = Path('lib/songs/musescore/georgia-on-my-mind.ts')
    target.write_text('// Trascritto dalle due immagini fornite; diteggiature proposte.\nimport type { Song } from "../../score";\n\nexport const georgiaOnMyMindMusescore: Song = '+json.dumps(song, ensure_ascii=False, indent=2)+';\n', encoding='utf-8')
    print(json.dumps(dict(output=str(target), measures=31, parts=4)))
