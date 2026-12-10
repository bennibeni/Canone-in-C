"""Importa la trascrizione per tastiera di Chameleon di Alex Allen."""
import argparse
import hashlib
import json
from pathlib import Path
from import_musescore import load_score, read


def build(source):
    root = load_score(source)
    xml_measures = root.find("part").findall("measure")
    forwards, backwards = [], []
    for m in xml_measures:
        number = int(m.attrib["number"])
        for b in m.findall("barline"):
            if b.find("ending") is not None:
                raise ValueError("Volta inattesa in questo arrangiamento")
            repeat = b.find("repeat")
            if repeat is not None:
                (forwards if repeat.attrib["direction"] == "forward" else backwards).append(number)
    if len(xml_measures) != 74 or forwards != [27, 35, 57, 59] or backwards != [34, 38, 58, 62]:
        raise ValueError("Struttura delle ripetizioni diversa dal file atteso")
    measures, key, _ = read(source, navigation_expanded=True)
    if any(m["duration"] != 16 or m["beats"] != 4 for m in measures):
        raise ValueError("Metro inatteso")
    written = [{"sourceNumber": m["number"], "chords": [], "rh": m["rh"], "lh": m["lh"]} for m in measures]
    groups = [
        (list(range(0, 26)), "Introduzione e tema"),
        (list(range(26, 34)) * 2, "Sezione B"),
        (list(range(34, 38)) * 2 + list(range(38, 56)), "Sezione C e ripresa"),
        (list(range(56, 58)) * 2 + list(range(58, 62)) * 2 + list(range(62, 74)), "Assolo e finale"),
    ]
    parts = []
    for i, (indices, title) in enumerate(groups):
        parts.append({
            "id": i + 1, "title": title, "subtitle": f"Battute {indices[0]+1}–{indices[-1]+1} dello spartito, con i ritornelli",
            "focus": "Riff sincopato e indipendenza delle mani", "tempo": 100,
            "firstMeasure": indices[0] + 1,
            "tips": ["100 BPM è una base di studio proposta: il file non specifica il tempo.", "I ritornelli sono già sviluppati; la griglia mantiene i numeri dello spartito."],
            "measures": [written[j] for j in indices],
        })
    return {
        "slug": "chameleon-musescore", "title": "Chameleon", "composer": "Herbie Hancock / Paul Jackson",
        "collection": "musescore", "credit": "Trascrizione per tastiera di Alex Allen (2018); crediti del file: Herbie Hancock e Paul Jackson.",
        "mode": "dorian", "videoKey": key, "baseKey": key, "beats": 4, "swing": False,
        "progression": [],
        "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/chameleon-herbie-hancock.mxl"}],
        "fullTips": [
            "74 battute scritte in 4/4; centro modale Si♭ dorico, con quattro bemolli in armatura.",
            "Il file non indica BPM: 100 è una base di studio modificabile nel lettore.",
            "I ritornelli 27–34, 35–38, 57–58 e 59–62 si eseguono due volte: 92 battute suonate in totale.",
            "Le lettere B/C e le annotazioni di assolo del file sono etichette di sezione, non vengono importate come accordi maggiori di Si o Do.",
            "Le battute 57–58 lasciano la destra in pausa per improvvisare sul basso. Le 69–74 sono pause per entrambe le mani; il finale di batteria e basso è indicato ma non trascritto in note.",
            "Non sono inventate diteggiature o note mancanti. Swing e dinamiche espressive non sono applicati automaticamente.",
        ], "parts": parts,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    song = build(args.source)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text('// Importato dal MusicXML fornito; ritornelli sviluppati.\nimport type { Song } from "../../score";\n\nexport const chameleonMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"written_measures": 74, "played_measures": sum(len(p["measures"]) for p in song["parts"]), "source_sha256": hashlib.sha256(args.source.read_bytes()).hexdigest()}))
