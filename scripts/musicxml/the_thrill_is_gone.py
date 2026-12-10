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
    repeats = [(int(m.attrib["number"]), e.attrib["direction"]) for m in xml_measures for e in m.findall(".//repeat")]
    if len(xml_measures) != 12 or repeats != [(1, "forward"), (12, "backward")]:
        raise ValueError("Struttura del ritornello inattesa")
    measures, key, tempo = read(source, navigation_expanded=True)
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
                elif kind in ("minor", "dominant"):
                    alter = int(el.findtext("root/root-alter", "0"))
                    accidental = "#" * alter if alter > 0 else "b" * -alter
                    chord = el.findtext("root/root-step") + accidental + ("m" if kind == "minor" else "7")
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
    parts = [{"id": i+1, "title": "Giro originale" if i == 0 else "Ripetizione del giro", "subtitle": "Battute 1–12 dello spartito", "focus": "Basso regolare e accordi sincopati", "tempo": tempo, "firstMeasure": 1, "tips": ["Studia prima il basso, poi aggiungi gli accordi della destra."], "measures": written} for i in range(2)]
    return {"slug": "the-thrill-is-gone-musescore", "title": "The Thrill Is Gone", "composer": "B.B. King", "collection": "musescore", "credit": "Importato dal file MusicXML fornito, che indica BB King come compositore. Versione pianistica di 12 battute.", "mode": "minor", "videoKey": key, "baseKey": key, "beats": 4, "swing": False, "progression": ["C#m", "F#m", "C#m", "A7", "G#7", "C#m", "G#7"], "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/the-thrill-is-gone.mxl"}], "fullTips": ["12 battute scritte in 4/4, Do diesis minore, a 100 BPM.", "Il ritornello completo è sviluppato in due passaggi: 24 battute eseguite.", "Sono conservati il basso, gli accordi sincopati, le pause e le legature del file."], "parts": parts}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Importa The Thrill Is Gone")
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    song = build(args.source)
    args.output.write_text('// Importato dal MusicXML fornito, ritornello sviluppato.\nimport type { Song } from "../../score";\n\nexport const theThrillIsGoneMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(hashlib.sha256(args.source.read_bytes()).hexdigest())
