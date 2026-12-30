"""Importa melodia e testo di Boom Boom e aggiunge un basso fondamentale/quinta."""
import argparse
from collections import defaultdict
from fractions import Fraction
import hashlib
import json
from pathlib import Path
from import_musescore import load_score, read, serialize
from fingering import finger
import re

ROOTS = {"C": ("C2", "G2"), "C6": ("C2", "G2"), "F7": ("F2", "C3"), "G7": ("G2", "D3")}


def add_fingering(parts):
    events, references, previous, tied = [], [], None, False
    steps = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
    for part in parts:
        for row in part["measures"]:
            refs = []
            for token in row["rh"].split():
                names = token.split(":")[0].split("+")
                if names == ["r"]:
                    previous, tied = None, False
                    continue
                pitches = []
                for name in names:
                    match = re.fullmatch(r"([A-G])([#b]?)(\d+)(_?)", name)
                    if not match:
                        raise ValueError(f"Nota non prevista: {name}")
                    step, accidental, octave, _ = match.groups()
                    pitches.append(steps[step] + {"": 0, "#": 1, "b": -1}[accidental] + (int(octave) + 1) * 12)
                if pitches != sorted(pitches):
                    raise ValueError("Accordo non ordinato")
                if tied:
                    if pitches != previous:
                        raise ValueError("Legatura parziale: aggiornare la diteggiatura")
                else:
                    events.append(pitches)
                refs.append(len(events) - 1)
                flags = [name.endswith("_") for name in names]
                if any(flags) and not all(flags):
                    raise ValueError("Legatura parziale non prevista")
                previous, tied = pitches, all(flags)
            references.append((row, refs))
            # Il basso alterna fondamentale (5) e quinta (1).
            row["lf"] = " ".join(str(5 if i % 2 == 0 else 1)
                for i, token in enumerate(row["lh"].split()) if not token.startswith("r:"))
    proposed = finger(events, "R")
    for row, refs in references:
        row["rf"] = " ".join("/".join(map(str, proposed[i])) for i in refs)


def join_syllables(items):
    out, previous = "", None
    for kind, text in items:
        if out and not (kind in ("middle", "end") and previous in ("begin", "middle")):
            out += " "
        out += text
        previous = kind
    return out.strip()


def at_jump(voice, destination):
    """Una legatura della prima volta non si trasferisce a una chiusura diversa.

    Conserva il collegamento solo se la prima nota della destinazione reca
    effettivamente una legatura di arrivo nel MusicXML.
    """
    allowed = set()
    at = last = 0
    for note in destination.findall("note"):
        start = last if note.find("chord") is not None else at
        duration = int(note.findtext("duration", "0"))
        if note.find("chord") is None: at += duration
        last = start
        pitch = note.find("pitch")
        if start == 0 and pitch is not None and any(t.attrib["type"] == "stop" for t in note.findall("tie")):
            alter = int(pitch.findtext("alter", "0"))
            accidental = "#" * alter if alter > 0 else "b" * -alter
            allowed.add(pitch.findtext("step") + accidental + pitch.findtext("octave"))
    tokens = voice.split()
    pitches, duration = tokens[-1].split(":")
    pitches = "+".join(p if not p.endswith("_") or p[:-1] in allowed else p[:-1] for p in pitches.split("+"))
    tokens[-1] = pitches + ":" + duration
    return " ".join(tokens)


def build(source):
    root = load_score(source)
    xml_measures = root.find("part").findall("measure")
    forwards, backwards, endings = [], [], {}
    for m in xml_measures:
        number = int(m.attrib["number"])
        for b in m.findall("barline"):
            repeat = b.find("repeat")
            if repeat is not None:
                if repeat.attrib["direction"] == "forward": forwards.append(number)
                else: backwards.append((number, int(repeat.attrib.get("times", "2"))))
            ending = b.find("ending")
            if ending is not None and ending.attrib["type"] == "start": endings[number] = ending.attrib["number"]
    if len(xml_measures) != 41 or forwards != [14, 27] or backwards != [(25, 3), (38, 2)] or endings != {25: "1, 2", 26: "3", 37: "1", 39: "2"}:
        raise ValueError("Struttura delle ripetizioni diversa dal file atteso")
    measures, key, tempo = read(source, navigation_expanded=True)
    written, verses, current, div = [], [], None, 2
    for m, xml in zip(measures, xml_measures, strict=True):
        div = int(xml.findtext("attributes/divisions", str(div)))
        lyrics = defaultdict(list)
        for note in xml.findall("note"):
            for lyric in note.findall("lyric"):
                text = lyric.findtext("text", "")
                if text: lyrics[lyric.attrib.get("number", "1")].append((lyric.findtext("syllabic", "single"), text))
        verses.append({k: join_syllables(items) for k, items in lyrics.items()})
        harmonies = xml.findall("harmony")
        if harmonies:
            if len(harmonies) != 1:
                raise ValueError("Più accordi nella stessa battuta: aggiornare il basso")
            h = harmonies[0]
            kind = h.findtext("kind")
            quality = {"major": "", "dominant": "7", "major-sixth": "6"}[kind]
            current = h.findtext("root/root-step") + quality
            if current not in ROOTS: raise ValueError(f"Accordo non previsto: {current}")
        events = []
        if current is None:
            events.append({"duration": Fraction(m["duration"]), "notes": []})
        else:
            bass = ROOTS[current]
            for offset in range(0, m["duration"], 4):
                events.append({"duration": Fraction(min(4, m["duration"] - offset)), "notes": [{"pitch": bass[(offset // 4) % 2], "tie": False}]})
        row = {"chords": [current] if current else [], "rh": m["rh"], "lh": serialize(events)}
        if m["number"] != 0: row["sourceNumber"] = m["number"]
        if m["duration"] != 16: row["duration"] = m["duration"]
        written.append(row)
    groups = [
        (list(range(0, 14)), "Introduzione e levare", "1"),
        (list(range(14, 26)), "Strofa 1", "1"),
        (list(range(14, 26)), "Strofa 2", "2"),
        (list(range(14, 25)) + [26], "Strofa 3", "3"),
        (list(range(27, 39)), "Ritornello · prima volta", "1"),
        (list(range(27, 37)) + [39, 40], "Ritornello · seconda volta", "2"),
    ]
    parts = []
    order = [j for indices, _, _ in groups for j in indices]
    position = 0
    for i, (indices, title, verse) in enumerate(groups):
        rows = []
        for j in indices:
            row = dict(written[j])
            next_index = order[position + 1] if position + 1 < len(order) else None
            if next_index is not None and next_index != j + 1:
                row["rh"] = at_jump(row["rh"], xml_measures[next_index])
            position += 1
            text = verses[j].get(verse) or verses[j].get("1")
            if text: row["lyrics"] = [text]
            rows.append(row)
        parts.append({"id": i + 1, "title": title, "subtitle": "Melodia originale e basso aggiunto", "focus": "Destra: canto; sinistra: fondamentale e quinta", "tempo": tempo, "firstMeasure": 1 if i == 0 else indices[0], **({"pickup": True} if i == 0 else {}), "tips": ["Il basso alterna fondamentale e quinta in semiminime; l'armonia segue gli accordi dello spartito.", "Il testo segue la strofa della ripetizione corrente."], "measures": rows})
    add_fingering(parts)
    return {
        "slug": "boom-boom-musescore", "title": "Boom Boom", "composer": "John Lee Hooker", "collection": "musescore",
        "credit": "Melodia, testo e accordi dal lead sheet fornito. Accompagnamento di basso semplice aggiunto per lo studio, non presente nell’originale allegato.",
        "mode": "major", "videoKey": key, "baseKey": key, "beats": 4, "swing": False,
        "progression": ["C", "F7", "C", "G7", "F7", "C"], "progressionLabel": "blues in Do",
        "links": [{"label": "Scarica il lead sheet originale (.mxl)", "url": "/scores/musescore/boom-boom-john-lee-hooker-lead-sheet-with-lyrics.mxl"}],
        "fullTips": [
            "Diteggiature proposte per lo studio nella tonalità originale: 1 = pollice, 5 = mignolo. Alla sinistra usa 5 sulla fondamentale e 1 sulla quinta; le note legate mantengono lo stesso dito. Le indicazioni non provengono dal lead sheet.",
            f"4/4, semiminima = {tempo:g}, come nel file. La melodia originale resta alla destra.",
            "Basso aggiunto: Do2–Sol2 su Do/Do6, Fa2–Do3 su Fa7 e Sol2–Re3 su Sol7, alternati in semiminime. Il levare iniziale resta senza basso perché non ha un accordo indicato.",
            "Le tre strofe e le prime/seconde volte finali sono già sviluppate; i numeri rimangono quelli dello spartito.",
            "Il testo mostrato sopra la tastiera e nelle battute segue la strofa corrente. Sono conservate anche le misure incomplete 0, 12 e 13, senza aggiungere pause.",
        ], "parts": parts,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    song = build(args.source)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text('// Melodia dal lead sheet, basso fondamentale/quinta aggiunto.\nimport type { Song } from "../../score";\n\nexport const boomBoomMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"written_measures": 41, "played_measures_with_pickup": sum(len(p["measures"]) for p in song["parts"]), "source_sha256": hashlib.sha256(args.source.read_bytes()).hexdigest()}))
