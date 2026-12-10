"""Importa l'arrangiamento di Nikodem Lorenz preservando le quattro voci e le volte."""
import argparse
from collections import defaultdict
from fractions import Fraction
import hashlib
import json
from pathlib import Path
from import_musescore import KEYS, load_score, serialize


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
            if time is not None and (time.findtext("beats"), time.findtext("beat-type")) != ("2", "2"):
                raise ValueError("Metro inatteso: l'arrangiamento deve essere in 2/2")
        sound = measure.find("direction/sound[@tempo]")
        if sound is not None:
            tempo = float(sound.attrib["tempo"])
        groups = defaultdict(list)
        cursor = last = maximum = Fraction(0)
        for el in measure:
            if el.tag in ("backup", "forward"):
                amount = Fraction(int(el.findtext("duration")) * 4, div)
                cursor += amount if el.tag == "forward" else -amount
            elif el.tag == "note":
                if el.find("grace") is not None:
                    raise ValueError("Acciaccatura non supportata")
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
                ties = {e.attrib["type"] for e in el.findall("tie")}
                groups[(field, start)].append({"pitch": name, "duration": duration, "tie": "start" in ties})
        if maximum != 16:
            raise ValueError(f"Durata inattesa nella battuta {number}: {maximum}")
        row = {"chords": [], "sourceNumber": number, "timeSignature": "2/2"}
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
                events.append({"duration": duration, "notes": notes})
                has_notes = has_notes or bool(notes)
                at = start + duration
            if at < maximum:
                events.append({"duration": maximum - at, "notes": []})
            if field in ("rh", "lh") or has_notes:
                row[field] = serialize(events)
        rows.append(row)
    if len(rows) != 69 or forwards != [1, 4] or backwards != [2, 5] or endings != {2: "1", 3: "2", 5: "1", 6: "2"}:
        raise ValueError("Struttura delle ripetizioni diversa dall'arrangiamento atteso")
    return rows, KEYS[fifths], tempo


def build(source):
    written, key, tempo = read(source)
    intro = [0, 1, 0, 2, 3, 4, 3, 5]
    groups = [
        (intro, "Introduzione con riprese"),
        (list(range(6, 22)), "Parte 2"),
        (list(range(22, 38)), "Parte 3"),
        (list(range(38, 54)), "Parte 4"),
        (list(range(54, 69)), "Finale"),
    ]
    parts = []
    for i, (indices, title) in enumerate(groups):
        parts.append({"id": i + 1, "title": title, "subtitle": "Battute 1–6, con prime e seconde volte" if i == 0 else f"Battute {indices[0]+1}–{indices[-1]+1}", "focus": "Mantieni distinte le voci tenute e il riff", "tempo": tempo, "firstMeasure": indices[0] + 1, "tips": ["Le ripetizioni sono già sviluppate; i numeri indicano la battuta dello spartito originale.", "Studia lentamente una mano alla volta, poi uniscile."], "measures": [written[j] for j in indices]})
    return {
        "slug": "seven-nation-army-musescore", "title": "Seven Nation Army", "composer": "The White Stripes",
        "collection": "musescore", "credit": "Arrangiamento per pianoforte di Nikodem Lorenz. Importato dal file MusicXML/MuseScore fornito.",
        "mode": "minor", "videoKey": key, "baseKey": key, "beats": 4, "timeSignature": "2/2", "swing": False,
        "progression": [], "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/seven-nation-army-arr-nikodem-lorenz.mxl"}],
        "fullTips": [
            f"69 battute scritte in 2/2 (alla breve), Mi minore. L'indicazione del file è semiminima = {tempo:g}.",
            "Prime e seconde volte già sviluppate: 1–2–1–3 e 4–5–4–6, poi 7–69. Il brano completo esegue 71 battute.",
            "Sono conservate le due voci della destra e le due della sinistra, comprese le note tenute mentre il riff continua.",
            "Non sono inventate diteggiature o sigle di accordo assenti nel file. Le dinamiche espressive non sono codificate nel modello delle note dell’app.",
        ], "parts": parts,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    song = build(args.source)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text('// Importato dal MusicXML fornito; prime e seconde volte sviluppate.\nimport type { Song } from "../../score";\n\nexport const sevenNationArmyMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"written_measures": 69, "played_measures": sum(len(p["measures"]) for p in song["parts"]), "source_sha256": hashlib.sha256(args.source.read_bytes()).hexdigest()}))
