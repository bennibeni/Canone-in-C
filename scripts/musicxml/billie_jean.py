"""Importa Billie Jean e sviluppa il D.S. al Coda del file fornito."""
import argparse
import hashlib
import json
from pathlib import Path
from import_musescore import load_score, read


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
            rows.append({"chords": m["chords"], "beats": m["beats"], **({"duration": m["duration"]} if m["duration"] != m["beats"] * 4 else {}), "rh": m["rh"], "lh": m["lh"]})
        parts.append({
            "id": i + 1, "title": title, "subtitle": f"Battute {start+1}–{stop} dello spartito",
            "focus": "Basso in crome alla sinistra e accordi/melodia alla destra",
            "tempo": tempo, "firstMeasure": start + 1,
            "tips": ["Conserva il basso regolare mentre studi la destra.", "I numeri si riferiscono allo spartito originale; la ripresa dal segno è già sviluppata nel brano completo."],
            "measures": rows,
        })
    return {
        "slug": "billie-jean-musescore", "title": "Billie Jean", "composer": "Michael Jackson",
        "collection": "musescore", "credit": "Importato dal file MusicXML/MuseScore fornito, conservando note, pause e indicazioni di ripresa.",
        "mode": "minor", "videoKey": key, "baseKey": key, "beats": 4, "swing": False,
        "progression": [],
        "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/billie-jean.mxl"}],
        "fullTips": [
            f"106 battute scritte in 4/4, a {tempo:g} BPM, in Fa♯ minore (tre diesis in armatura).",
            "D.S. al Coda eseguito automaticamente: battute 1–54, ritorno al segno 15–50, poi coda 55–106. In totale 142 battute suonate.",
            "Le prime due battute del file sono pause per entrambe le mani.",
            "Non sono aggiunte diteggiature o sigle di accordo assenti nel file. Le dinamiche espressive non sono codificate nel modello delle note dell’app.",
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
