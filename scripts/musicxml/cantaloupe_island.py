"""Importa Cantaloupe Island preservando le tre voci e le durate fino alle semifuse."""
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
            if time is not None and (time.findtext("beats"), time.findtext("beat-type")) != ("4", "4"):
                raise ValueError("Metro inatteso: l'arrangiamento deve essere in 4/4")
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
                events.append({"duration": duration, "notes": notes})
                has_notes = has_notes or bool(notes)
                at = start + duration
            if at < maximum:
                events.append({"duration": maximum - at, "notes": []})
            if field in ("rh", "lh") or has_notes:
                row[field] = serialize(events)
        rows.append(row)
    if len(rows) != 100 or forwards or backwards or endings or fifths != -4 or tempo != 115:
        raise ValueError("Struttura diversa dal file Cantaloupe Island atteso")
    return rows, KEYS[fifths], tempo



def build(source):
    rows, key, tempo = read(source)
    bounds = [0, 18, 34, 50, 66, 82, 100]
    parts = []
    for i, (start, stop) in enumerate(zip(bounds, bounds[1:])):
        parts.append({"id": i + 1, "title": "Introduzione e tema" if i == 0 else "Finale" if i == 5 else f"Parte {i+1}", "subtitle": f"Battute {start+1}–{stop}", "focus": "Mantieni distinte le voci e regolare il basso", "tempo": tempo, "firstMeasure": start+1, "tips": ["Studia prima le mani separate e poi uniscile lentamente."], "measures": rows[start:stop]})
    return {"slug": "cantaloupe-island-musescore", "title": "Cantaloupe Island", "composer": "Herbie Hancock", "collection": "musescore", "credit": "Versione pianistica Cantaloupe Island / Cantaloop, importata dal file MusicXML fornito.", "mode": "minor", "videoKey": key, "baseKey": key, "beats": 4, "timeSignature": "4/4", "swing": False, "progression": [], "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/cantaloupe-island-herbie-hancock-cantaloop-2-0-cantaloop-piano-6.mxl"}], "fullTips": ["100 battute in 4/4, Fa minore, a 115 BPM.", "Le prime due battute sono di pausa, come nel file originale.", "Sono conservate le due voci della destra e la sinistra, le legature e le durate fino alle semifuse."], "parts": parts}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    song = build(args.source)
    args.output.write_text('// Importato dal MusicXML fornito, con tre voci e durate esatte.\nimport type { Song } from "../../score";\n\nexport const cantaloupeIslandMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"measures": sum(len(p["measures"]) for p in song["parts"]), "source_sha256": hashlib.sha256(args.source.read_bytes()).hexdigest()}))
