"""Importa So What con tema, trascrizione del solo e ripetizioni del file."""
import argparse
from fractions import Fraction
import hashlib
import json
from pathlib import Path
from import_musescore import load_score, read


def build(source):
    root = load_score(source)
    xml_measures = root.find("part").findall("measure")
    forwards, backwards, endings = [], [], {}
    for m in xml_measures:
        number = int(m.attrib["number"])
        for b in m.findall("barline"):
            repeat = b.find("repeat")
            if repeat is not None:
                (forwards if repeat.attrib["direction"] == "forward" else backwards).append(number)
            ending = b.find("ending")
            if ending is not None and ending.attrib["type"] == "start":
                endings[number] = ending.attrib["number"]
    if len(xml_measures) != 91 or forwards != [2] or backwards != [9, 91] or endings != {9: "1", 10: "2"}:
        raise ValueError("Struttura delle ripetizioni diversa dal file atteso")
    measures, key, _ = read(source, navigation_expanded=True)
    current, divisions = "N.C.", 4
    written = []
    for measure, xml in zip(measures, xml_measures, strict=True):
        if xml.find("attributes/divisions") is not None:
            divisions = int(xml.findtext("attributes/divisions"))
        cursor = Fraction(0)
        changes = []
        for el in xml:
            if el.tag in ("backup", "forward"):
                amount = Fraction(int(el.findtext("duration")) * 4, divisions)
                cursor += amount if el.tag == "forward" else -amount
            elif el.tag == "note" and el.find("chord") is None:
                cursor += Fraction(int(el.findtext("duration", "0")) * 4, divisions)
            elif el.tag == "harmony":
                kind = el.findtext("kind")
                if kind == "none":
                    chord = "N.C."
                elif kind == "minor-seventh":
                    alter = int(el.findtext("root/root-alter", "0"))
                    accidental = "#" * alter if alter > 0 else "b" * -alter
                    chord = el.findtext("root/root-step") + accidental + "m7"
                else:
                    raise ValueError(f"Sigla armonica non supportata: {kind}")
                position = cursor + Fraction(int(el.findtext("offset", "0")) * 4, divisions)
                if position.denominator != 1 or not 0 <= position < measure["duration"]:
                    raise ValueError("Posizione dell'accordo non valida")
                changes.append((int(position), chord))
        changes.sort()
        if not changes or changes[0][0] > 0:
            changes.insert(0, (0, current))
        current = changes[-1][1]
        row = {"sourceNumber": measure["number"], "chords": [c for _, c in changes], "chordOffsets": [t for t, _ in changes], "rh": measure["rh"], "lh": measure["lh"]}
        written.append(row)
    # Il ritornello finale privo di apertura riprende dall'inizio. Percorso verificato
    # anche con music21.repeat.Expander: due passaggi di 98 battute ciascuno.
    theme = list(range(0, 9)) + list(range(1, 8)) + list(range(9, 25))
    groups = [
        (theme, "Tema A–B–A"),
        (list(range(25, 58)), "Assolo · battute 26–58"),
        (list(range(58, 91)), "Assolo · battute 59–91"),
        (theme, "Ripresa del tema"),
        (list(range(25, 58)), "Ripresa assolo · 26–58"),
        (list(range(58, 91)), "Ripresa assolo · 59–91"),
    ]
    parts = []
    for i, (indices, title) in enumerate(groups):
        parts.append({"id": i + 1, "title": title, "subtitle": "Tema con prima e seconda volta" if i in (0, 3) else f"Battute {indices[0]+1}–{indices[-1]+1} dello spartito", "focus": "Risposta degli accordi e fraseggio dell’assolo", "tempo": 120, "firstMeasure": indices[0] + 1, "tips": ["Il tempo di 120 BPM è una proposta di studio: nel file non è specificato.", "I numeri nella griglia si riferiscono allo spartito originale."], "measures": [written[j] for j in indices]})
    return {
        "slug": "so-what-musescore", "title": "So What", "composer": "Miles Davis", "collection": "musescore",
        "credit": "Importato dal file MusicXML/MuseScore fornito, che comprende la trascrizione dell’assolo di Miles Davis.",
        "mode": "dorian", "videoKey": key, "baseKey": key, "beats": 4, "swing": False,
        "progression": ["Dm7", "Ebm7", "Dm7"], "progressionLabel": "centri armonici del tema e dell’assolo",
        "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/so-what.mxl"}],
        "fullTips": [
            "91 battute scritte in 4/4. Il centro modale principale è Re dorico, senza alterazioni fisse in armatura.",
            "Il file non indica BPM: 120 è un tempo di studio modificabile nel lettore.",
            "Le ripetizioni scritte sono sviluppate: 1–9, 2–8, 10–91, poi l’intero percorso una seconda volta; in totale 196 battute eseguite.",
            "Le sigle Em7, Dm7, Fm7 ed Ebm7 cambiano nei punti indicati nel file, anche sul levare dell’ultimo movimento. N.C. significa senza accordo indicato.",
            "Non sono inventate diteggiature; lo swing e le dinamiche espressive non sono applicati automaticamente.",
        ], "parts": parts,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    song = build(args.source)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text('// Importato dal MusicXML fornito; ripetizioni sviluppate.\nimport type { Song } from "../../score";\n\nexport const soWhatMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"written_measures": 91, "played_measures": sum(len(p["measures"]) for p in song["parts"]), "source_sha256": hashlib.sha256(args.source.read_bytes()).hexdigest()}))
