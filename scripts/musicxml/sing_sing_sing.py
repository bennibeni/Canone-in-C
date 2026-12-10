"""Importa Sing Sing Sing, trascrizione Carnegie Hall del 1938."""
import argparse
from collections import defaultdict
from fractions import Fraction
import hashlib
import json
from pathlib import Path
from import_musescore import KEYS, load_score, serialize as serialize_plain, pitches


def event_pitches(event):
    grace = ",".join("+".join(g) for g in event.get("graces", []))
    return (grace + "~" if grace else "") + pitches(event["notes"])


def serialize(events):
    tokens, i = [], 0
    while i < len(events):
        event = events[i]
        if event.get("tuplet"):
            implicit = not event.get("ts")
            group = []
            while i < len(events):
                e = events[i]
                if implicit and (not e.get("tuplet") or (group and e.get("ts"))):
                    break
                if not e.get("tuplet"):
                    raise ValueError("Gruppo irregolare interrotto")
                group.append(e)
                i += 1
                if e.get("te"):
                    break
            if not implicit and not group[-1].get("te"):
                raise ValueError("Gruppo irregolare senza fine")
            total = sum(e["duration"] for e in group)
            unit = min(e["duration"] for e in group)
            weights = [e["duration"] / unit for e in group]
            if total.denominator != 1 or any(w.denominator != 1 for w in weights):
                raise ValueError("Durate irregolari non rappresentabili")
            tokens.append("[" + " ".join(event_pitches(e) + (f":{int(w)}" if w != 1 else "") for e, w in zip(group, weights)) + f"]:{int(total)}")
            continue
        text = serialize_plain([event])
        if event.get("graces"):
            text = ",".join("+".join(g) for g in event["graces"]) + "~" + text
        tokens.append(text)
        i += 1
    return " ".join(tokens)


def read(source):
    root = load_score(source)
    if len(root.findall("part")) != 1:
        raise ValueError("Il file deve contenere una sola parte pianistica")
    measures = root.find("part").findall("measure")
    forwards, backwards, endings = [], [], {}
    div, fifths, tempo = 1, None, 220
    beats, beat_type = 2, 2
    rows = []
    fields = {(1, "1"): "rh", (1, "2"): "rh2", (2, "5"): "lh", (2, "6"): "lh2"}
    for measure in measures:
        number = int(measure.attrib["number"])
        for bar in measure.findall("barline"):
            repeat = bar.find("repeat")
            if repeat is not None:
                (forwards if repeat.attrib["direction"] == "forward" else backwards).append(number)
            ending = bar.find("ending")
            if ending is not None and ending.attrib["type"] == "start":
                endings[number] = ending.attrib["number"]
        attr = measure.find("attributes")
        if attr is not None:
            div = int(attr.findtext("divisions", str(div)))
            key = attr.find("key")
            if key is not None:
                value = int(key.findtext("fifths", "0"))
                if fifths is not None and fifths != value:
                    raise ValueError("Cambio di armatura non supportato")
                fifths = value
            time = attr.find("time")
            if time is not None:
                beats, beat_type = int(time.findtext("beats")), int(time.findtext("beat-type"))
                if (beats, beat_type) not in ((2, 2), (6, 4), (4, 4)):
                    raise ValueError("Metro inatteso")
        sound = measure.find("direction/sound[@tempo]")
        if sound is not None:
            tempo = float(sound.attrib["tempo"])
        groups = defaultdict(list)
        pending = defaultdict(list)
        cursor = last = maximum = Fraction(0)
        for el in measure:
            if el.tag in ("backup", "forward"):
                amount = Fraction(int(el.findtext("duration")) * 4, div)
                cursor += amount if el.tag == "forward" else -amount
            elif el.tag == "note":
                duration = Fraction(int(el.findtext("duration", "0")) * 4, div)
                start = last if el.find("chord") is not None else cursor
                if el.find("chord") is None:
                    cursor += duration
                last, maximum = start, max(maximum, start + duration)
                field = fields[(int(el.findtext("staff", "1")), el.findtext("voice", "1"))]
                pitch = el.find("pitch")
                name = None
                if pitch is not None:
                    alter = int(pitch.findtext("alter", "0"))
                    accidental = "#" * alter if alter > 0 else "b" * -alter
                    name = f"{pitch.findtext('step')}{accidental}{pitch.findtext('octave')}"
                if el.find("grace") is not None:
                    if name is None:
                        raise ValueError("Acciaccatura senza altezza")
                    if el.find("chord") is not None:
                        pending[field][-1].append(name)
                    else:
                        pending[field].append([name])
                    continue
                ties = {e.attrib["type"] for e in el.findall("tie")}
                graces = pending.pop(field, []) if el.find("chord") is None else []
                groups[(field, start)].append({"pitch": name, "duration": duration, "tie": "start" in ties, "graces": graces, "tuplet": el.find("time-modification") is not None, "ts": el.find("notations/tuplet[@type='start']") is not None, "te": el.find("notations/tuplet[@type='stop']") is not None})
        if any(pending.values()):
            raise ValueError(f"Acciaccature senza nota principale: {number}")
        if maximum != Fraction(beats * 16, beat_type):
            raise ValueError(f"Durata inattesa nella battuta {number}: {maximum}")
        row = {"chords": [], "sourceNumber": number, "timeSignature": f"{beats}/{beat_type}", "beats": beats * 4 / beat_type}
        for field in ("rh", "rh2", "lh", "lh2"):
            events, at = [], Fraction(0)
            has_notes = False
            for (voice, start), chord in sorted(groups.items()):
                if voice != field:
                    continue
                durations = {n["duration"] for n in chord}
                if len(durations) != 1 or start < at:
                    raise ValueError(f"Sovrapposizione nella stessa voce: {number} {field}")
                if start > at:
                    events.append({"duration": start - at, "notes": []})
                notes = [n for n in chord if n["pitch"] is not None]
                duration = durations.pop()
                events.append({"duration": duration, "notes": notes, **{k: chord[0][k] for k in ("graces", "tuplet", "ts", "te")}})
                has_notes = has_notes or bool(notes)
                at = start + duration
            if at < maximum:
                events.append({"duration": maximum - at, "notes": []})
            if field in ("rh", "lh") or has_notes:
                try:
                    row[field] = serialize(events)
                except ValueError as exc:
                    raise ValueError(f"Battuta {number}, {field}: {exc}; {events}") from exc
        rows.append(row)
    if len(rows) != 290 or forwards != [12, 81, 106, 171] or backwards != [19, 88, 113, 178] or endings != {19: "1", 20: "2", 88: "1", 89: "2"} or fifths != 0 or tempo != 220:
        raise ValueError("Struttura diversa dal file Sing Sing Sing atteso")
    return rows, KEYS[fifths], tempo




def playback_order():
    return list(range(19)) + list(range(11,18)) + list(range(19,88)) + list(range(80,87)) + list(range(88,113)) + list(range(105,113)) + list(range(113,178)) + list(range(170,178)) + list(range(178,290))


def build(source):
    rows, key, tempo = read(source)
    order = playback_order()
    parts = []
    # Le sezioni seguono le indicazioni di assolo del file, suddivise per lo studio.
    sections = [(0,40,"Introduzione e tema"),(40,114,"Assolo di clarinetto"),(114,178,"Assolo di tromba"),(178,290,"Assolo di pianoforte")]
    for first, stop, title in sections:
        indices = [j for j in order if first <= j < stop]
        start, section_part = 0, 0
        while start < len(indices):
            end = min(start + 16, len(indices))
            while end < len(indices) and any("_" in rows[indices[end-1]].get(field, "").split()[-1] for field in ("rh", "lh", "rh2", "lh2") if rows[indices[end-1]].get(field)):
                end += 1
            group = indices[start:end]
            section_part += 1
            parts.append({"id":len(parts)+1,"title":f"{title} · {section_part}","subtitle":f"Battute originali {group[0]+1}–{group[-1]+1}","focus":"Fraseggio swing e indipendenza delle mani","tempo":tempo,"firstMeasure":group[0]+1,"tips":["Le ripetizioni sono già sviluppate; i numeri rimandano allo spartito originale.","Riduci il tempo per studiare i passaggi degli assoli."],"measures":[rows[j] for j in group]})
            start = end
    return {"slug":"sing-sing-sing-musescore","title":"Sing, Sing, Sing (With a Swing)","composer":"Louis Prima · Benny Goodman","collection":"musescore","credit":"Trascrizione pianistica del concerto alla Carnegie Hall del 1938, dal file fornito. Composizione di Louis Prima; il file indica Benny Goodman.","mode":"minor","videoKey":key,"baseKey":key,"beats":4,"timeSignature":"2/2","swing":True,"progression":[],"links":[{"label":"Scarica il file MuseScore originale (.mxl)","url":"/scores/musescore/sing-sing-sing-1938-carnegie-hall-piano-transcription.mxl"},{"label":"Crediti del brano","url":"https://www.brasswindpublications.co.uk/acatalog/Sing-Sing-Sing-1.html"}],"fullTips":["290 battute scritte, 320 battute eseguite con le ripetizioni, a 220 BPM.","Il metro è 2/2 fino alla battuta 185, 6/4 alla 186 e 4/4 dalla 187.","Le prime e seconde volte e gli altri ritornelli sono già sviluppati; restano visibili i numeri dello spartito.","Swing attivo come indicato nel file. Sono conservati gli assoli, le seconde voci, le acciaccature e i gruppi irregolari."],"parts":parts}


if __name__ == "__main__":
    parser=argparse.ArgumentParser(description="Importa Sing Sing Sing, trascrizione Carnegie Hall 1938")
    parser.add_argument("source",type=Path)
    parser.add_argument("output",type=Path)
    args=parser.parse_args()
    song=build(args.source)
    args.output.write_text('// Importato dal MusicXML fornito, con ripetizioni sviluppate.\nimport type { Song } from "../../score";\n\nexport const singSingSingMusescore: Song = '+json.dumps(song,ensure_ascii=False,indent=2)+';\n',encoding="utf-8")
    print(json.dumps({"measures":sum(len(p["measures"]) for p in song["parts"]),"source_sha256":hashlib.sha256(args.source.read_bytes()).hexdigest()}))
