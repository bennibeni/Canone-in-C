"""Importa esclusivamente i due arrangiamenti MusicXML forniti dall'utente."""
import argparse
import json
from fractions import Fraction as Q
from pathlib import Path
from import_musescore import load_score
from battisti_adele import midi, assign_fingers, encode

FILES = {
    'harvest-moon': ('neil-young-harvest-moon-piano-solo.mxl', 'Harvest Moon', 137, 112),
    'after-the-gold-rush': ('after-the-gold-rush-neil-young-after-the-gold-rush.mxl', 'After the Gold Rush', 47, 90),
}


def build(source, kind):
    filename, title, count, tempo = FILES[kind]
    root = load_score(source)
    measures = root.find('part').findall('measure')
    assert len(measures) == count
    assert measures[0].findtext('attributes/key/fifths') == '2'
    assert len(root.findall('part')) == 1
    # Prima volta: 5–25; seconda volta: 5–24, poi finale alternativo 26.
    order = list(range(count)) if kind == 'harvest-moon' else list(range(25)) + list(range(4, 24)) + list(range(25, 47))
    notes, graces, opened = [], [], {}
    written_boundaries = {'R': set(), 'L': set()}
    divisions, gaps = 1, []
    for played, index in enumerate(order):
        measure = measures[index]
        divisions = int(measure.findtext('attributes/divisions', str(divisions)))
        cursor = last = maximum = Q(0)
        for el in measure:
            if el.tag in ('backup', 'forward'):
                cursor += Q(int(el.findtext('duration')) * 4, divisions) * (1 if el.tag == 'forward' else -1)
            if el.tag != 'note':
                continue
            duration = Q(int(el.findtext('duration', '0')) * 4, divisions)
            start = last if el.find('chord') is not None else cursor
            if el.find('chord') is None:
                cursor += duration
            last, maximum = start, max(maximum, start + duration)
            pitch = el.find('pitch')
            if pitch is None:
                continue
            alter = int(pitch.findtext('alter', '0'))
            name = pitch.findtext('step') + ('#' * alter if alter > 0 else 'b' * -alter) + pitch.findtext('octave')
            hand = 'R' if el.findtext('staff', '1') == '1' else 'L'
            at = played * 16 + start
            if el.find('grace') is not None:
                graces.append(dict(absolute=at, pitch=name, hand=hand))
                continue
            written_boundaries[hand].update((at, at + duration))
            key = hand, el.findtext('voice', '1'), midi(name)
            ties = {e.attrib['type'] for e in el.findall('tie')}
            if 'stop' in ties:
                assert key in opened, (played, name)
                note = opened[key]
                if note['absolute'] + note['duration'] != at:
                    gaps.append((index + 1, name))
                note['duration'] = at + duration - note['absolute']
            else:
                note = dict(absolute=at, duration=duration, midi=midi(name), pitch=name, hand=hand, stop=False)
                notes.append(note)
            if 'start' in ties:
                opened[key] = note
            else:
                opened.pop(key, None)
        assert maximum == 16, (index, maximum)
    assert not opened
    for hand in ('R', 'L'):
        assign_fingers(notes, hand)
    rows = []
    for played, index in enumerate(order):
        offset = played * 16
        row = dict(sourceNumber=index + 1, chords=[])
        for hand, field, ff, gf in [('R', 'rh', 'rf', 'rgf'), ('L', 'lh', 'lf', 'lgf')]:
            selected = [n for n in notes if n['hand'] == hand and n['absolute'] < offset + 16 and n['absolute'] + n['duration'] > offset]
            boundaries = sorted({Q(offset), Q(offset + 16)} | {max(Q(offset), n['absolute']) for n in selected} |
                                {min(Q(offset + 16), n['absolute'] + n['duration']) for n in selected} |
                                {at for at in written_boundaries[hand] if offset <= at <= offset + 16})
            events = []
            for a, b in zip(boundaries, boundaries[1:]):
                sounding = sorted([n for n in selected if n['absolute'] <= a < n['absolute'] + n['duration']], key=lambda n: n['midi'])
                events.append(dict(duration=b-a, notes=[dict(n, tie=n['absolute'] + n['duration'] > b) for n in sounding]))
            # Raggruppa durate frazionarie fino al successivo confine intero.
            i = 0
            while i < len(events):
                if events[i]['duration'].denominator == 1:
                    i += 1
                    continue
                total, j = Q(0), i
                while j < len(events):
                    total += events[j]['duration']
                    events[j]['tuplet'] = True
                    j += 1
                    if total.denominator == 1:
                        break
                events[i]['ts'], events[j-1]['te'] = True, True
                i = j
            row[field], row[ff] = encode(events)
            small = [g for g in graces if g['hand'] == hand and offset <= g['absolute'] < offset + 16]
            if small:
                assert len(small) == 1
                g = small[0]
                tokens = row[field].split()
                at = Q(0)
                for k, token in enumerate(tokens):
                    if at == g['absolute'] - offset:
                        tokens[k] = g['pitch'] + '~' + token
                        main = next(n for n in selected if n['absolute'] == g['absolute'])
                        row[gf] = str(main['finger'] - 1 if main['finger'] > 1 else 2)
                        break
                    at += Q(token.split(':')[-1])
                else:
                    raise ValueError('Acciaccatura senza nota principale')
                row[field] = ' '.join(tokens)
        row['_ties'] = any(n['absolute'] < offset + 16 < n['absolute'] + n['duration'] for n in notes)
        rows.append(row)
    parts, i = [], 0
    tempo_boundary = order.index(43) if kind == 'after-the-gold-rush' else len(rows)
    while i < len(rows):
        end = min(i + 8, len(rows), tempo_boundary if i < tempo_boundary else len(rows))
        while end < len(rows) and rows[end-1]['_ties'] and end != tempo_boundary:
            end += 1
        chunk = [{k:v for k,v in row.items() if not k.startswith('_')} for row in rows[i:end]]
        parts.append(dict(id=len(parts)+1, title='Finale · più lento' if i == tempo_boundary else f'Parte {len(parts)+1}',
                          subtitle=f"Battute originali {chunk[0]['sourceNumber']}–{chunk[-1]['sourceNumber']}",
                          firstMeasure=chunk[0]['sourceNumber'], tempo=80 if i >= tempo_boundary and kind == 'after-the-gold-rush' else tempo,
                          focus='Melodia e accompagnamento', tips=['Diteggiature proposte nella tonalità originale. Studia prima a mani separate.'], measures=chunk))
        i = end
    tips = [f'{count} battute scritte in Re maggiore, 4/4; {len(rows)} battute nel percorso eseguito.',
            'Diteggiature proposte per entrambe le mani, con dita coerenti sulle note tenute. Il file originale è scaricabile.',
            'Note e durate provengono dal file fornito. Le dinamiche, il pedale e le corone vanno curati durante lo studio.']
    if kind == 'harvest-moon':
        tips.append('Tempo: semiminima = 112. Conservate le terzine e le tre acciaccature delle battute 106, 108 e 116, con diteggiatura dedicata.')
    else:
        tips.append('Ripetizione sviluppata: battute 1–25, ritorno 5–24, poi 26–47. Il finale dalla battuta 44 è a 80 BPM, rispetto ai 90 iniziali; nel brano completo il lettore usa il tempo medio delle parti.')
    if gaps:
        tips.append('Alcune legature nella fonte attraversano attacchi intermedi: le note interessate sono mantenute fino alla loro continuazione, anche quando omesse dall’accordo intermedio.')
    return dict(slug=kind+'-musescore', title=title, composer='Neil Young', collection='musescore',
                credit='Note, ritmi e ripetizioni dall’arrangiamento MusicXML fornito; diteggiature proposte per entrambe le mani.', mode='major', baseKey='D', videoKey='D', beats=4,
                progression=[], fullTips=tips, parts=parts,
                links=[dict(label='Scarica lo spartito originale (.mxl)', url='/scores/musescore/'+filename)])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('kind', choices=FILES)
    parser.add_argument('source', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    song = build(args.source, args.kind)
    symbol = 'harvestMoonMusescore' if args.kind == 'harvest-moon' else 'afterTheGoldRushMusescore'
    args.output.write_text('// Dal MusicXML fornito; diteggiature proposte.\nimport type { Song } from "../../score";\n\nexport const '+symbol+': Song = '+json.dumps(song, ensure_ascii=False, indent=2)+';\n', encoding='utf-8')
    print(json.dumps(dict(title=song['title'], parts=len(song['parts']), measures=sum(len(p['measures']) for p in song['parts']))))
