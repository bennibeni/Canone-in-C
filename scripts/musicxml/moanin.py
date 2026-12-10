"""Importa Moanin preservando voci, acciaccature e gruppi irregolari."""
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
    div, fifths, tempo = 1, None, 118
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
            if time is not None and (time.findtext("beats"), time.findtext("beat-type")) != ("4", "4"):
                raise ValueError("Metro inatteso: l'arrangiamento deve essere in 4/4")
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
        # Le legature di Re7 attraversano una nota intermedia nella stessa voce XML.
        if number == 78:
            held = []
            for (field, start), chord in list(groups.items()):
                if field != "rh":
                    continue
                for note in list(chord):
                    if note["pitch"] == "D7":
                        chord.remove(note)
                        if note["tie"]:
                            held.append(start)
            if held != [Fraction(0), Fraction(8)]:
                raise ValueError("Legature di Re7 inattese")
            for start in held:
                groups[("rh2", start)] = [{"pitch": "D7", "duration": Fraction(2), "tie": False, "graces": [], "tuplet": False, "ts": False, "te": False}]
        if maximum != 16:
            raise ValueError(f"Durata inattesa nella battuta {number}: {maximum}")
        row = {"chords": [], "sourceNumber": number, "timeSignature": "4/4"}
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
    if len(rows) != 98 or forwards or backwards or endings or fifths != -3 or tempo != 128:
        raise ValueError("Struttura diversa dal file Moanin atteso")
    return rows, KEYS[fifths], tempo



def build(source):
    rows, key, tempo = read(source)
    bounds = [0, 16, 32, 48, 64, 80, 98]
    parts = []
    for i, (start, stop) in enumerate(zip(bounds, bounds[1:])):
        parts.append({"id": i + 1, "title": "Introduzione e tema" if i == 0 else "Finale" if i == 5 else f"Parte {i+1}", "subtitle": f"Battute {start+1}–{stop}", "focus": "Mantieni distinte le voci e regolare il basso", "tempo": tempo, "firstMeasure": start+1, "tips": ["Studia prima le mani separate e poi uniscile lentamente."], "measures": rows[start:stop]})
    return {"slug": "moanin-musescore", "title": "Moanin’", "composer": "Bobby Timmons · Art Blakey & The Jazz Messengers", "collection": "musescore", "credit": "Composizione di Bobby Timmons. Importato dal file fornito, i cui metadati riportano Art Blakely e Lucas M.", "mode": "dorian", "videoKey": key, "baseKey": key, "beats": 4, "timeSignature": "4/4", "swing": True, "progression": [], "links": [{"label": "Crediti · Blue Note", "url": "https://www.youtube.com/watch?v=fsJ3JjpZyoA"}, {"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/moanin.mxl"}], "fullTips": ["98 battute in 4/4, centro tonale Fa e tre bemolli in armatura, a 128 BPM.", "Il file indica Swing: l’opzione è attiva inizialmente e si può disattivare nel lettore.", "Sono conservate le due mani, le seconde voci, le acciaccature, le legature e i gruppi irregolari. Non sono presenti sigle degli accordi nel file. Le due legature non contigue di Re7 alla battuta 78 sono rese come voce tenuta separata."], "parts": parts}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    song = build(args.source)
    args.output.write_text('// Importato dal MusicXML fornito, con voci, acciaccature e gruppi irregolari.\nimport type { Song } from "../../score";\n\nexport const moaninMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"measures": sum(len(p["measures"]) for p in song["parts"]), "source_sha256": hashlib.sha256(args.source.read_bytes()).hexdigest()}))
