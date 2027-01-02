"""Estrae intervalli sonori dal MusicXML per confrontarli con il lettore dell'app.

Non usa il serializzatore di importazione: confronta direttamente gli eventi XML.
Le unità di uscita sono 1/180 di sedicesimo, come nel parser TypeScript.
"""
import json
import sys
from fractions import Fraction
import xml.etree.ElementTree as ET
import zipfile

with zipfile.ZipFile(sys.argv[1]) as archive:
    container = ET.fromstring(archive.read("META-INF/container.xml"))
    filename = next(e.attrib["full-path"] for e in container.iter() if e.tag.endswith("rootfile"))
    root = ET.fromstring(archive.read(filename))

notes, durations, opened = [], [], {}
offset = Fraction(0)
divisions = 1
part_id = None
if "--part" in sys.argv:
    position = sys.argv.index("--part")
    part_id = sys.argv[position + 1]
    del sys.argv[position:position + 2]
part = root.find("part") if part_id is None else root.find(f"part[@id='{part_id}']")
if part is None:
    raise ValueError(f"Parte inesistente: {part_id}")
measures = part.findall("measure")
sustain_ties = "--sustain-ties" in sys.argv
cross_voice_ties = "--cross-voice-ties" in sys.argv
args = [a for a in sys.argv[2:] if a not in ("--sustain-ties", "--cross-voice-ties")]
if args:
    if args[0] != "--order":
        raise ValueError("Opzione non supportata")
    order = json.loads(args[1])
    measures = [measures[i] for i in order]
for measure in measures:
    attributes = measure.find("attributes/divisions")
    if attributes is not None:
        divisions = int(attributes.text)
    cursor = last = maximum = Fraction(0)
    for element in measure:
        if element.tag in ("backup", "forward"):
            delta = Fraction(int(element.findtext("duration")) * 4, divisions)
            cursor += delta if element.tag == "forward" else -delta
        if element.tag != "note":
            continue
        duration = Fraction(int(element.findtext("duration", "0")) * 4, divisions)
        start = last if element.find("chord") is not None else cursor
        if element.find("chord") is None:
            cursor += duration
        last, maximum = start, max(maximum, start + duration)
        pitch = element.find("pitch")
        if pitch is None:
            continue
        midi = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}[pitch.findtext("step")] + int(pitch.findtext("alter", "0")) + (int(pitch.findtext("octave")) + 1) * 12
        hand = "R" if element.findtext("staff", "1") == "1" else "L"
        key = (hand, element.findtext("voice", "1"), midi)
        tie = {e.attrib["type"] for e in element.findall("tie")}
        absolute = offset + start
        if "stop" in tie:
            previous = opened.get(key)
            if previous is None and cross_voice_ties:
                candidates = [k for k, n in opened.items() if k[0] == hand and k[2] == midi and n[1] + n[2] == absolute]
                if len(candidates) == 1:
                    previous = opened.pop(candidates[0])
            if previous is None or (previous[1] + previous[2] != absolute and not sustain_ties):
                raise ValueError(f"Legatura XML senza origine: battuta {measure.attrib['number']}")
            previous[2] = absolute + duration - previous[1]
            item = previous
        else:
            item = [midi, absolute, duration, hand]
            notes.append(item)
        if "start" in tie:
            opened[key] = item
        else:
            opened.pop(key, None)
    durations.append(int(maximum))
    offset += maximum
if opened:
    raise ValueError("Legature aperte alla fine del file")
print(json.dumps({"length": int(offset), "durations": durations, "notes": [[m, int(s * 180), int(d * 180), h] for m, s, d, h in notes]}))
