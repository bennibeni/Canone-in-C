"""Importazione esatta di un MusicXML/MXL per pianoforte nel modello Song.

Conserva i due pentagrammi, pause, accordi, legature, cambi di metro e terzine.
Non ricava diteggiature o armonie assenti. Fallisce sulle strutture non supportate.
"""
import argparse
import hashlib
import json
from collections import defaultdict
from fractions import Fraction
from pathlib import Path
import xml.etree.ElementTree as ET
import zipfile

STEPS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
KEYS = {-7: "Cb", -6: "Gb", -5: "Db", -4: "Ab", -3: "Eb", -2: "Bb", -1: "F", 0: "C", 1: "G", 2: "D", 3: "A", 4: "E", 5: "B", 6: "F#", 7: "C#"}
FIGURES = [16, 12, 8, 6, 4, 3, 2, Fraction(3, 2), 1, Fraction(3, 4), Fraction(1, 2), Fraction(1, 4)]


def load_score(path):
    if zipfile.is_zipfile(path):
        with zipfile.ZipFile(path) as archive:
            container = ET.fromstring(archive.read("META-INF/container.xml"))
            filename = next(e.attrib["full-path"] for e in container.iter() if e.tag.endswith("rootfile"))
            return ET.fromstring(archive.read(filename))
    return ET.parse(path).getroot()


def read(path, navigation_expanded=False):
    root = load_score(path)
    parts = root.findall("part")
    if len(parts) != 1:
        raise ValueError("Serve un file per pianoforte con un'unica parte e due pentagrammi")
    if not navigation_expanded and (root.findall(".//repeat") or root.findall(".//ending")):
        raise ValueError("Espandere le ripetizioni prima dell'importazione")
    div, beats, beat_type, tempo, fifths = 1, 4, 4, 120, 0
    measures = []
    for measure in parts[0].findall("measure"):
        attributes = measure.find("attributes")
        if attributes is not None:
            div = int(attributes.findtext("divisions", str(div)))
            time = attributes.find("time")
            if time is not None:
                beats, beat_type = int(time.findtext("beats")), int(time.findtext("beat-type"))
            key = attributes.find("key")
            if key is not None:
                new_fifths = int(key.findtext("fifths", "0"))
                if measures and new_fifths != fifths:
                    raise ValueError("Cambio di armatura non ancora supportato")
                fifths = new_fifths
        if beat_type != 4:
            raise ValueError("Sono supportati i metri con semiminima come movimento")
        sound = measure.find("direction/sound[@tempo]")
        if sound is not None:
            value = float(sound.attrib["tempo"])
            if measures and value != tempo:
                raise ValueError("Cambio di tempo BPM: dividere in parti prima dell'importazione")
            tempo = value
        t = last = end = Fraction(0)
        groups = defaultdict(list)
        voices = defaultdict(set)
        for el in measure:
            if el.tag in ("backup", "forward"):
                amount = Fraction(int(el.findtext("duration")) * 4, div)
                t += amount if el.tag == "forward" else -amount
            elif el.tag == "note":
                if el.find("grace") is not None:
                    raise ValueError("Acciaccatura non ancora supportata da questo importatore")
                duration = Fraction(int(el.findtext("duration", "0")) * 4, div)
                start = last if el.find("chord") is not None else t
                if el.find("chord") is None:
                    t += duration
                last, end = start, max(end, start + duration)
                staff = int(el.findtext("staff", "1"))
                if staff not in (1, 2):
                    raise ValueError("Pentagramma non supportato")
                voices[staff].add(el.findtext("voice", "1"))
                pitch = el.find("pitch")
                if pitch is None and el.find("rest") is None:
                    raise ValueError("Nota priva di altezza")
                name = None
                if pitch is not None:
                    step = pitch.findtext("step")
                    alter = int(pitch.findtext("alter", "0"))
                    accidental = "#" * alter if alter > 0 else "b" * -alter
                    name = f"{step}{accidental}{pitch.findtext('octave')}"
                ties = {e.attrib["type"] for e in el.findall("tie")}
                groups[(staff, start)].append({"pitch": name, "duration": duration, "tie": "start" in ties})
        if any(len(v) != 1 for v in voices.values()):
            raise ValueError(f"Più voci sullo stesso pentagramma, battuta {measure.attrib['number']}")
        if end > beats * 4 or end <= 0 or end.denominator != 1:
            raise ValueError("Durata di battuta non valida")
        hands = {}
        for staff in (1, 2):
            events, cursor = [], Fraction(0)
            for (s, at), chord in sorted(groups.items()):
                if s != staff:
                    continue
                durations = {n["duration"] for n in chord}
                if len(durations) != 1 or at < cursor:
                    raise ValueError("Accordo con durate diseguali o voci sovrapposte")
                if at > cursor:
                    events.append({"duration": at - cursor, "notes": []})
                duration = durations.pop()
                events.append({"duration": duration, "notes": [n for n in chord if n["pitch"] is not None]})
                cursor = at + duration
            if cursor < end:
                events.append({"duration": end - cursor, "notes": []})
            hands[staff] = serialize(events)
        measures.append({"number": int(measure.attrib["number"]), "beats": beats, "duration": int(end), "rh": hands[1], "lh": hands[2], "chords": []})
    return measures, KEYS[fifths], tempo


def pitches(notes, continuing=False):
    return "+".join(n["pitch"] + ("_" if continuing or n["tie"] else "") for n in notes) or "r"


def serialize(events):
    tokens, i = [], 0
    while i < len(events):
        event = events[i]
        duration = event["duration"]
        if duration.denominator not in (1, 2, 4):
            group = events[i:i + 3]
            if len(group) != 3 or any(e["duration"] != Fraction(4, 3) for e in group):
                raise ValueError("Gruppo irregolare non supportato: serve una terzina di crome completa")
            tokens.append("[" + " ".join(pitches(e["notes"]) for e in group) + "]:4")
            i += 3
            continue
        left = duration
        while left:
            piece = next(d for d in FIGURES if d <= left)
            tokens.append(f"{pitches(event['notes'], left > piece)}:{float(piece):g}")
            left -= piece
        i += 1
    return " ".join(tokens)


def export(source, output):
    measures, key, tempo = read(source)
    starts = [0] + [i for i in range(1, len(measures)) if measures[i]["beats"] != measures[i - 1]["beats"]]
    sections = []
    titles = ["Intro e tema", "Sezione in 4/4", "Ripresa del tema", "Finale"]
    for i, start in enumerate(starts):
        stop = starts[i + 1] if i + 1 < len(starts) else len(measures)
        rows = []
        for m in measures[start:stop]:
            rows.append({"chords": m["chords"], "beats": m["beats"], **({"duration": m["duration"]} if m["duration"] != m["beats"] * 4 else {}), "rh": m["rh"], "lh": m["lh"]})
        sections.append({"id": i + 1, "title": titles[i] if i < len(titles) else f"Parte {i+1}", "subtitle": f"Battute {start+1}–{stop} · {measures[start]['beats']}/4", "focus": "Note originali del file, mani separate e legature", "tempo": tempo, "firstMeasure": start + 1, "tips": ["Studia prima il basso con la sinistra, poi aggiungi la destra.", "Lo swing può essere attivato o disattivato nel lettore."], "measures": rows})
    song = {"slug": "money-musescore", "title": "Money", "composer": "Pink Floyd (Roger Waters)", "collection": "musescore", "credit": "Trascrizione per pianoforte di Anthenius; musica e testo di Roger Waters. Importato dal file MuseScore fornito.", "mode": "minor", "videoKey": key, "baseKey": key, "beats": measures[0]["beats"], "swing": True, "progression": [], "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/money-pink-floyd.mxl"}], "fullTips": [f"{len(measures)} battute a {tempo:g} BPM; Si minore, con due diesis in armatura.", "Il metro passa da 7/4 a 4/4 alla battuta 53, torna in 7/4 alla 122 e in 4/4 alla 137.", "La prima battuta contiene due movimenti di pausa. Sono conservate le terzine e le legature del file.", "Il file indica Swing: l'opzione è attiva inizialmente. Non sono state aggiunte diteggiature o sigle di accordo assenti dalla partitura."], "parts": sections}
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text('// Importato dal MusicXML fornito, senza arrotondare le durate.\nimport type { Song } from "../../score";\n\nexport const moneyMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"output": str(output), "measures": len(measures), "parts": len(sections), "source_sha256": hashlib.sha256(source.read_bytes()).hexdigest()}, ensure_ascii=False))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Importa la trascrizione MusicXML di Money")
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    export(args.source, args.output)
