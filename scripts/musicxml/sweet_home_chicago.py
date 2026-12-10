"""Importa Sweet Home Chicago con ritornello e D.S. al Coda."""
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
    div, fifths, tempo = 1, None, 124
    beats, beat_type = 4, 4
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
                if (beats, beat_type) not in ((4, 4),):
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
    markers = {kind: int(m.attrib["number"]) for m in measures for sound in m.findall("direction/sound") for kind in ("segno", "tocoda", "dalsegno", "coda") if kind in sound.attrib}
    if len(rows) != 91 or forwards != [5] or backwards != [16] or endings != {16: "1"} or fifths != 0 or tempo != 124 or markers != {"segno": 18, "tocoda": 28, "dalsegno": 53, "coda": 54}:
        raise ValueError("Struttura diversa dal file Sweet Home Chicago atteso")
    return rows, KEYS[fifths], tempo





def playback_order():
    return list(range(16)) + list(range(4,15)) + list(range(16,53)) + list(range(17,28)) + list(range(53,91))


def build(source):
    rows, key, tempo = read(source)
    groups = [(list(range(16)) + list(range(4,15)), "Introduzione e tema con ritornello"), (list(range(16,33)), "Tema"), (list(range(33,53)), "Raccordo al D.S."), (list(range(17,28)), "Ripresa dal segno"), (list(range(53,72)), "Coda · prima parte"), (list(range(72,91)), "Coda · finale")]
    parts = [{"id":i+1,"title":title,"subtitle":f"Battute originali {indices[0]+1}–{indices[-1]+1}","focus":"Basso blues, fraseggio e indipendenza delle mani","tempo":tempo,"firstMeasure":indices[0]+1,"tips":["Le ripetizioni e il D.S. al Coda sono già sviluppati.","I numeri si riferiscono alle battute dello spartito originale."],"measures":[rows[j] for j in indices]} for i,(indices,title) in enumerate(groups)]
    return {"slug":"sweet-home-chicago-musescore","title":"Sweet Home Chicago","composer":"The Blues Brothers","collection":"musescore","credit":"Versione The Blues Brothers, arrangiamento adargy come indicato nel file MusicXML fornito.","mode":"major","videoKey":key,"baseKey":key,"beats":4,"timeSignature":"4/4","swing":False,"progression":[],"links":[{"label":"Scarica il file MuseScore originale (.mxl)","url":"/scores/musescore/sweet-home-chicago.mxl"}],"fullTips":["91 battute scritte in 4/4, blues in Do, a 124 BPM.","Percorso completo: 1–16, 5–15, 17–53, ritorno al segno 18–28, poi coda 54–91. Totale: 113 battute.","Sono conservati il basso originale, gli accordi e la melodia, le acciaccature, le legature e le terzine scritte.","Le durate seguono il file; non sono aggiunte sigle di accordo o diteggiature assenti nello spartito."],"parts":parts}


if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source",type=Path)
    parser.add_argument("output",type=Path)
    args=parser.parse_args()
    song=build(args.source)
    args.output.write_text('// Importato dal MusicXML fornito; ritornello e D.S. al Coda sviluppati.\nimport type { Song } from "../../score";\n\nexport const sweetHomeChicagoMusescore: Song = '+json.dumps(song,ensure_ascii=False,indent=2)+';\n',encoding="utf-8")
    print(json.dumps({"measures":sum(len(p["measures"]) for p in song["parts"]),"source_sha256":hashlib.sha256(args.source.read_bytes()).hexdigest()}))
