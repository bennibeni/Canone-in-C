"""Importa il MusicXML fornito di Albachiara, con ritornelli e tempi della fonte."""
import argparse
import copy
from fractions import Fraction
import hashlib
import json
from pathlib import Path
import tempfile
import xml.etree.ElementTree as ET

from import_musescore import load_score, read


# Proposte per la tonalità originale. Un gruppo separato da spazi per ogni
# attacco, pause escluse; le barre separano le dita di un accordo dal basso.
FINGERINGS = {
    1: ("4 3 2 1 2 3 4", "5 3 2 1 5 3 1 3"),
    2: ("5", "5 3 2 1 5 3 2 1"),
    3: (" ".join(["2/4"] * 4 + ["1/3"] * 12), "5 3 2 1 5 3 1 5"),
    4: (" ".join(["1/3"] * 16), "5 3 2 1 5 3 1 5"),
    5: ("1/5 1/5", "1 2"),
    6: ("1/5 1/5 4", "3 4 5"),
    7: ("1/5 1/5", "1 2"),
    8: ("1/5 1/3 2/4 2/4 3/5", "1 5"),
    9: ("1/3/5 1/3/5 1/2/5 1/2/5 4", "1 2"),
    10: ("1/3/5 1/3/5 3 4 2", "3 4"),
    11: ("1/2/5 2/5 2/5 5 4 1/3/5 4 5 3", "5 1"),
    12: ("1 1/3 1 1/3 2/4 2/4 3/5", "1 5"),
    13: ("3 4 3 1 3 4 3 1", " ".join(["5/1"] * 16)),
    14: ("3 4 3 1 3 4 3 1", " ".join(["5/1"] * 16)),
    15: ("3 4 3 1", " ".join(["5/1"] * 16)),
    16: ("4 4 4 4 4 3 2 1 5 5 5 5 4 3", " ".join(["5/1"] * 14)),
    17: ("4 4 4 4 4 3 2 1 5 5 5 5 4 3", " ".join(["5/1"] * 14)),
    18: ("1/3/5 1/3/5 1/2/5 1/2/5 4", "1 2"),
    19: ("1/3/5 1/3/5 3 4 2", "3 4"),
    20: ("1/2/5 2/5 2/5 5 4 1/3/5 4 5 3", "5 1"),
    21: ("1 1/3 1 1/3 2/4 2/4 3/5", "1 5"),
    22: ("1/3/5 1/3/5 1/2/5 1/2/5 4", "1 2"),
    23: ("1/3/5 1/3/5 3 4 2", "3 4"),
    24: ("1/2/5 2/5 2/5 5 4 " + " ".join(["1/5"] * 8), "5"),
    25: (" ".join(["1/5"] * 8), " ".join(["5/1"] * 8)),
    26: ("1/3/5 1/3/5", "3 2"),
    27: ("1/3/5 1/3/5", "1 5"),
    28: ("1/3/5 1/3/5", "2 1"),
    29: ("1/3/5", "5"),
    30: ("1/3/5 1/3/5", "1 2"),
    31: ("1/3/5 1/3/5", "3 1"),
    32: ("1/3/5 1/3/5 1/3/5 1/3/5", "5 1"),
    33: ("1/3/5 1/3/5 1/3/5 1/3/5", "1 5"),
}


def validate_fingers(line, fingering, hand, number):
    attacks = [t.split(":")[0] for t in line.split() if not t.startswith("r:")]
    groups = fingering.split()
    if len(attacks) != len(groups):
        raise ValueError(f"Numero di diteggiature errato: battuta {number}, mano {hand}")
    for pitches, group in zip(attacks, groups, strict=True):
        fingers = [int(f) for f in group.split("/")]
        if len(fingers) != len(pitches.split("+")) or any(not 1 <= f <= 5 for f in fingers):
            raise ValueError(f"Diteggiatura incompleta: battuta {number}, mano {hand}")
        expected = sorted(set(fingers), reverse=hand == "L")
        if fingers != expected:
            raise ValueError(f"Dita sovrapposte o invertite: battuta {number}, mano {hand}")


def note_name(element, prefix):
    step = element.findtext(f"{prefix}-step")
    alter = int(element.findtext(f"{prefix}-alter", "0"))
    return step + ("#" * alter if alter > 0 else "b" * -alter)


def build(source):
    root = load_score(source)
    xml_measures = root.find("part").findall("measure")
    repeats = [(int(m.attrib["number"]), e.attrib["direction"])
               for m in xml_measures for e in m.findall("barline/repeat")]
    if len(xml_measures) != 33 or repeats != [(9, "forward"), (12, "backward"), (13, "forward"), (18, "forward"), (21, "backward")]:
        raise ValueError("La struttura del file è diversa dalla partitura verificata")

    # Il lettore condiviso rifiuta i cambi di tempo: le note passano attraverso
    # una copia temporanea, mentre i tempi originali vengono conservati per parte.
    normalized = copy.deepcopy(root)
    for sound in normalized.findall(".//sound"):
        sound.attrib.pop("tempo", None)
    with tempfile.TemporaryDirectory() as directory:
        temporary = Path(directory) / "notes.xml"
        ET.ElementTree(normalized).write(temporary, encoding="utf-8")
        measures, key, _ = read(temporary, navigation_expanded=True)

    written, current_chord, tempo, divisions = [], None, 70.0, 4
    tempi = []
    for measure, xml in zip(measures, xml_measures, strict=True):
        number = measure["number"]
        if xml.find("attributes/divisions") is not None:
            divisions = int(xml.findtext("attributes/divisions"))
        for sound in xml.findall("direction/sound[@tempo]"):
            tempo = float(sound.attrib["tempo"])
            tempi.append((number, tempo))
        cursor = Fraction(0)
        changes = []
        for el in xml:
            if el.tag in ("backup", "forward"):
                delta = Fraction(int(el.findtext("duration")) * 4, divisions)
                cursor += delta if el.tag == "forward" else -delta
            elif el.tag == "note" and el.find("chord") is None:
                cursor += Fraction(int(el.findtext("duration", "0")) * 4, divisions)
            elif el.tag == "harmony":
                suffix = {"major": "", "minor": "m", "dominant": "7"}.get(el.findtext("kind"))
                if suffix is None:
                    raise ValueError(f"Accordo non supportato alla battuta {number}")
                chord = note_name(el.find("root"), "root") + suffix
                if el.find("bass") is not None:
                    chord += "/" + note_name(el.find("bass"), "bass")
                position = cursor + Fraction(int(el.findtext("offset", "0")) * 4, divisions)
                if position.denominator != 1 or not 0 <= position < measure["duration"]:
                    raise ValueError(f"Posizione armonica non valida alla battuta {number}")
                changes.append((int(position), chord))
        changes.sort()
        if current_chord and (not changes or changes[0][0] > 0):
            changes.insert(0, (0, current_chord))
        if changes:
            current_chord = changes[-1][1]
        rf, lf = FINGERINGS[number]
        validate_fingers(measure["rh"], rf, "R", number)
        validate_fingers(measure["lh"], lf, "L", number)
        written.append({
            "sourceNumber": number,
            "chords": [chord for _, chord in changes],
            "chordOffsets": [position for position, _ in changes],
            "rh": measure["rh"], "lh": measure["lh"],
            "rf": rf, "lf": lf,
        })
    if tempi != [(1, 70.0), (4, 32.5), (5, 70.0)]:
        raise ValueError(f"Tempi inattesi: {tempi}")

    groups = [
        (list(range(0, 3)), "Introduzione", 70),
        ([3], "Battuta 4 · rallentamento", 32.5),
        (list(range(4, 8)), "Prima frase", 70),
        (list(range(8, 12)) * 2, "Prima sezione · ritornello sviluppato", 70),
        (list(range(12, 17)), "Arpeggi e sviluppo", 70),
        (list(range(17, 21)) * 2, "Seconda sezione · ritornello sviluppato", 70),
        (list(range(21, 25)), "Raccordo", 70),
        (list(range(25, 29)), "Accordi e pause", 70),
        (list(range(29, 33)), "Conclusione", 70),
    ]
    parts = []
    for i, (indices, title, part_tempo) in enumerate(groups):
        parts.append({
            "id": i + 1, "title": title,
            "subtitle": f"Battute {min(indices)+1}–{max(indices)+1} del file originale",
            "focus": "Note originali e accordi del file MusicXML",
            "tempo": part_tempo, "firstMeasure": indices[0] + 1,
            "tips": ["Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
                     "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."],
            "measures": [written[j] for j in indices],
        })
    return {
        "slug": "albachiara-musescore", "title": root.findtext("work/work-title"),
        "composer": root.findtext("identification/creator[@type='composer']"),
        "collection": "musescore",
        "credit": "Note, pause, accordi e legature dal file MusicXML/MuseScore fornito; diteggiature proposte per entrambe le mani.",
        "mode": "major", "baseKey": key, "videoKey": key, "beats": 4, "swing": False,
        "progression": list(dict.fromkeys(c for m in written for c in m["chords"])),
        "progressionLabel": "gli accordi presenti nel file",
        "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/albachiara.mxl"}],
        "fullTips": [
            "33 battute scritte in 4/4, senza alterazioni in armatura; il file indica Vasco Rossi come compositore.",
            "Ritornelli 9–12 e 18–21 sviluppati due volte. Percorso: 1–12, 9–12, 13–21, 18–21, 22–33; totale 41 battute eseguite.",
            "Alla battuta 13 c'è un ulteriore segno d'apertura senza chiusura corrispondente: non viene inventata una ripetizione per quel segno incompleto.",
            "Tempo principale: semiminima = 70. Alla battuta 4 il file indica croma = 65, cioè semiminima = 32,5; la parte dedicata conserva questo rallentamento. Nel brano completo il tempo del lettore resta uniforme e regolabile.",
            "Sono conservati anche gli accordi fuori dal movimento: nelle battute 26–29 le sigle seguono le posizioni temporali scritte nel MusicXML.",
            "Le diteggiature sono proposte per lo studio, aggiunte alla trascrizione: non sono presenti nel file originale, che rimane scaricabile e invariato.",
            "Nelle ottave usa 1–5 alla destra e 5–1 alla sinistra. Negli arpeggi ampi sposta mano e avambraccio, senza mantenere aperta tutta l'estensione fra la prima e l'ultima nota.",
        ],
        "parts": parts,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    song = build(args.source)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text('// Importato dal MusicXML fornito; ritornelli definiti sviluppati.\nimport type { Song } from "../../score";\n\nexport const albachiaraMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"output": str(args.output), "written_measures": 33, "played_measures": sum(len(p["measures"]) for p in song["parts"]), "source_sha256": hashlib.sha256(args.source.read_bytes()).hexdigest()}))
