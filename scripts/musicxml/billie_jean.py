"""Importa Billie Jean e sviluppa il D.S. al Coda del file fornito."""
import argparse
import hashlib
import json
from pathlib import Path
from import_musescore import load_score, read


# Diteggiature proposte nella tonalità originale, per i motivi presenti nel file.
# Le dita degli accordi seguono l'ordine delle note, dal basso verso l'alto.
RIGHT_FINGERS = {
    "r:16": "",
    "A3+C#4+F#4:2 r:2 r:2 B3+D#4+G#4:2 r:8": "1/2/5 1/2/5",
    "C#4+E4+A4:2 r:2 r:2 B3+D#4+G#4:2 r:8": "1/2/5 1/2/5",
    "A3+D4+F#4:2 r:2 r:2 A3+D4+F#4:2 r:8": "1/3/5 1/3/5",
    "D3_+F#3+A3+D4:8 D3:2 E3_:2 E3:1 D3:3": "1/2/3/5 1 2 2 1",
    "F#3+A3+C#4+F#4:6 F#3:2 A3:2 F#3:2 E4:2 A3:2": "1/2/3/5 1 2 1 4 2",
    "F#4+A4+C#5+F#5:6 A4_+C#5_:2 A4+C#5:2 G#4+B4:2 A4+C#5:4": "1/2/3/5 1/3 1/3 1/2 2/4",
    "D4_+F#4+A4+D5:8 D4:2 E4_:2 E4:1 D4:3": "1/2/3/5 1 2 2 1",
    "F#4+A4+C#5+F#5:6 F#4:2 A4:2 F#4:2 E5:2 A4:2": "1/2/3/5 1 2 1 4 2",
    "D3+F#3+A3+D4:16": "1/2/3/5",
    "E#3+G#3+B3+C#4:16": "1/2/4/5",
}
LEFT_FINGERS = {
    "r:16": "",
    "F#2:2 C#2:2 E2:2 F#2:2 E2:2 C#2:2 B1:2 C#2:2": "1 4 2 1 2 4 5 4",
    "B2:2 F#2:2 A2:2 B2:2 r:2 F#2:2 E2:2 F#2:2": "1 3 2 1 3 4 3",
    "B2:2 F#2:2 A2:2 B2:2 r:2 F#2:2 E2:2 C#2:2": "1 3 2 1 3 4 5",
    "D2:6 D2:6 D2:4": "5 5 5",
    "F#2:6 F#2:6 D2:4": "1 1 4",
    "D2:6 D2:6 A1:3 A1:1": "1 1 5 5",
    "C#2:4 D2:4 E2:4 F2:4": "4 3 2 1",
}


def fingering_for(line, patterns, hand):
    if line not in patterns:
        raise ValueError(f"Motivo della mano {hand} non verificato per la diteggiatura: {line}")
    proposed = patterns[line]
    notes = [token.split(":")[0] for token in line.split() if not token.startswith("r:")]
    groups = proposed.split()
    if len(notes) != len(groups):
        raise ValueError(f"Numero di diteggiature errato per la mano {hand}")
    for chord, group in zip(notes, groups, strict=True):
        fingers = [int(f) for f in group.split("/")]
        if len(fingers) != len(chord.split("+")) or any(not 1 <= f <= 5 for f in fingers):
            raise ValueError(f"Diteggiatura incompleta per la mano {hand}")
        if fingers != sorted(set(fingers), reverse=hand == "L"):
            raise ValueError(f"Dita sovrapposte o invertite per la mano {hand}")
    return proposed


def build(source):
    measures, key, tempo = read(source)
    markers = {}
    for i, measure in enumerate(load_score(source).find("part").findall("measure")):
        for sound in measure.findall("direction/sound"):
            for kind in ("segno", "tocoda", "dalsegno", "coda"):
                if kind in sound.attrib:
                    if kind in markers:
                        raise ValueError(f"Più marcatori {kind}: navigazione ambigua")
                    markers[kind] = i
    if markers != {"segno": 14, "tocoda": 49, "dalsegno": 53, "coda": 54}:
        raise ValueError(f"I richiami non corrispondono alla trascrizione attesa: {markers}")
    ranges = [
        (0, 14, "Introduzione"),
        (14, 50, "Tema"),
        (50, 54, "Raccordo al D.S."),
        (14, 50, "Ripresa dal segno"),
        (54, len(measures), "Coda"),
    ]
    parts = []
    for i, (start, stop, title) in enumerate(ranges):
        rows = []
        for m in measures[start:stop]:
            rows.append({"chords": m["chords"], "beats": m["beats"], **({"duration": m["duration"]} if m["duration"] != m["beats"] * 4 else {}), "rh": m["rh"], "lh": m["lh"],
                         "rf": fingering_for(m["rh"], RIGHT_FINGERS, "R"), "lf": fingering_for(m["lh"], LEFT_FINGERS, "L")})
        parts.append({
            "id": i + 1, "title": title, "subtitle": f"Battute {start+1}–{stop} dello spartito",
            "focus": "Basso in crome alla sinistra e accordi/melodia alla destra",
            "tempo": tempo, "firstMeasure": start + 1,
            "tips": ["Conserva il basso regolare mentre studi la destra. Nel riff principale la sinistra usa 1–4–2–1–2–4–5–4.", "I numeri si riferiscono allo spartito originale; la ripresa dal segno è già sviluppata nel brano completo.", "Le diteggiature sono proposte per lo studio nella tonalità originale, non indicazioni presenti nel file MuseScore."],
            "measures": rows,
        })
    return {
        "slug": "billie-jean-musescore", "title": "Billie Jean", "composer": "Michael Jackson",
        "collection": "musescore", "credit": "Note, pause e indicazioni di ripresa dal file MusicXML/MuseScore fornito; diteggiature proposte per entrambe le mani.",
        "mode": "minor", "videoKey": key, "baseKey": key, "beats": 4, "swing": False,
        "progression": [],
        "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/billie-jean.mxl"}],
        "fullTips": [
            f"106 battute scritte in 4/4, a {tempo:g} BPM, in Fa♯ minore (tre diesis in armatura).",
            "D.S. al Coda eseguito automaticamente: battute 1–54, ritorno al segno 15–50, poi coda 55–106. In totale 142 battute suonate.",
            "Le prime due battute del file sono pause per entrambe le mani.",
            "Le diteggiature di entrambe le mani sono proposte per lo studio nella tonalità originale. Gli accordi ripetuti mantengono le stesse dita e le note legate non si ribattono.",
            "Negli accordi di quattro note all'ottava della destra usa 1–2–3–5; lascia rilassare la mano nelle pause. Non sono aggiunte sigle di accordo assenti nel file e il file originale resta invariato.",
            "Le dinamiche espressive non sono codificate nel modello delle note dell’app.",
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
    args.output.write_text('// Importato dal MusicXML fornito; D.S. al Coda sviluppato.\nimport type { Song } from "../../score";\n\nexport const billieJeanMusescore: Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"output": str(args.output), "written_measures": 106, "played_measures": sum(len(p["measures"]) for p in song["parts"]), "source_sha256": hashlib.sha256(args.source.read_bytes()).hexdigest()}))
