"""Importa Crazy Little Thing Called Love con accordi e swing."""
import argparse
from collections import defaultdict
from fractions import Fraction
import hashlib
import json
from pathlib import Path
from import_musescore import KEYS, load_score as load_original, serialize as serialize_plain, pitches



def load_score(source):
    from copy import deepcopy
    import xml.etree.ElementTree as ET
    root = load_original(source)
    melody, piano = root.findall("part")
    if (melody.attrib["id"], piano.attrib["id"]) != ("P1", "P2"):
        raise ValueError("Parti sorgenti inattese")
    md = pd = 1
    for a, b in zip(melody.findall("measure"), piano.findall("measure"), strict=True):
        md = int(a.findtext("attributes/divisions",str(md)))
        pd = int(b.findtext("attributes/divisions",str(pd)))
        if md != pd:
            raise ValueError("Risoluzioni diverse nelle due parti")
        if a.attrib["number"] == "1":
            b.append(deepcopy(a.find("direction")))
        backup = ET.SubElement(b,"backup")
        ET.SubElement(backup,"duration").text = str(pd*4)
        for original in a:
            if original.tag not in ("note", "backup", "forward"):
                continue
            note = deepcopy(original)
            if note.tag == "note":
                voice = note.find("voice")
                if voice is None:
                    voice = ET.SubElement(note,"voice")
                voice.text = "2"
                staff = note.find("staff")
                if staff is None:
                    staff = ET.SubElement(note,"staff")
                staff.text = "1"
            b.append(note)
    root.remove(melody)
    return root


def event_pitches(event):
    grace = ",".join("+".join(g) for g in event.get("graces", []))
    return (grace + "~" if grace else "") + pitches(event["notes"])


def serialize(events):
    tokens, i = [], 0
    while i < len(events):
        event = events[i]
        if event.get("tuplet"):
            implicit = not event.get("ts")
            group = []
            while i < len(events):
                e = events[i]
                if implicit and (not e.get("tuplet") or (group and e.get("ts"))):
                    break
                if not e.get("tuplet"):
                    raise ValueError("Gruppo irregolare interrotto")
                group.append(e)
                i += 1
                if e.get("te"):
                    break
            if not implicit and not group[-1].get("te"):
                raise ValueError("Gruppo irregolare senza fine")
            total = sum(e["duration"] for e in group)
            unit = min(e["duration"] for e in group)
            weights = [e["duration"] / unit for e in group]
            if total.denominator != 1 or any(w.denominator != 1 for w in weights):
                raise ValueError("Durate irregolari non rappresentabili")
            tokens.append("[" + " ".join(event_pitches(e) + (f":{int(w)}" if w != 1 else "") for e, w in zip(group, weights)) + f"]:{int(total)}")
            continue
        text = serialize_plain([event])
        if event.get("graces"):
            text = ",".join("+".join(g) for g in event["graces"]) + "~" + text
        tokens.append(text)
        i += 1
    return " ".join(tokens)


def read(source):
    root = load_score(source)
    if len(root.findall("part")) != 1:
        raise ValueError("Il file deve contenere una sola parte pianistica")
    measures = root.find("part").findall("measure")
    forwards, backwards, endings = [], [], {}
    div, fifths, tempo = 1, None, 94
    beats, beat_type = 4, 4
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
            if time is not None:
                beats, beat_type = int(time.findtext("beats")), int(time.findtext("beat-type"))
                if (beats, beat_type) not in ((4, 4),):
                    raise ValueError("Metro inatteso")
        sound = measure.find("direction/sound[@tempo]")
        if sound is not None:
            tempo = float(sound.attrib["tempo"])
        groups = defaultdict(list)
        pending = defaultdict(list)
        cursor = last = maximum = Fraction(0)
        for el in measure:
            if el.tag in ("backup", "forward"):
                amount = Fraction(int(el.findtext("duration")) * 4, div)
                cursor += amount if el.tag == "forward" else -amount
            elif el.tag == "note":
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
                if el.find("grace") is not None:
                    if name is None:
                        raise ValueError("Acciaccatura senza altezza")
                    if el.find("chord") is not None:
                        pending[field][-1].append(name)
                    else:
                        pending[field].append([name])
                    continue
                ties = {e.attrib["type"] for e in el.findall("tie")}
                graces = pending.pop(field, []) if el.find("chord") is None else []
                groups[(field, start)].append({"pitch": name, "duration": duration, "tie": "start" in ties, "graces": graces, "tuplet": el.find("time-modification") is not None, "ts": el.find("notations/tuplet[@type='start']") is not None, "te": el.find("notations/tuplet[@type='stop']") is not None})
        if any(pending.values()):
            raise ValueError(f"Acciaccature senza nota principale: {number}")
        if maximum != Fraction(beats * 16, beat_type):
            raise ValueError(f"Durata inattesa nella battuta {number}: {maximum}")
        row = {"chords": [], "sourceNumber": number, "timeSignature": f"{beats}/{beat_type}", "beats": beats * 4 / beat_type}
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
                events.append({"duration": duration, "notes": notes, **{k: chord[0][k] for k in ("graces", "tuplet", "ts", "te")}})
                has_notes = has_notes or bool(notes)
                at = start + duration
            if at < maximum:
                events.append({"duration": maximum - at, "notes": []})
            if field in ("rh", "lh") or has_notes:
                try:
                    row[field] = serialize(events)
                except ValueError as exc:
                    raise ValueError(f"Battuta {number}, {field}: {exc}; {events}") from exc
        rows.append(row)
    if len(rows) != 90 or forwards != [27] or backwards != [62] or endings != {36:"1",63:"2"} or fifths != 0 or tempo != 94:
        raise ValueError("Struttura diversa dal file Walk on the Wild Side atteso")
    return rows, KEYS[fifths], tempo






def add_harmonies(rows, source):
    divisions, current = 1, "N.C."
    suffixes = {"major": "", "dominant": "7", "power": "5", "major-sixth": "6"}
    def pitch(el, name):
        step = el.findtext(f"{name}/{name}-step")
        alter = int(el.findtext(f"{name}/{name}-alter", "0"))
        return step + ("#" * alter if alter > 0 else "b" * -alter)
    for row, measure in zip(rows, load_score(source).findall("part/measure"), strict=True):
        divisions = int(measure.findtext("attributes/divisions", str(divisions)))
        cursor, changes = Fraction(0), []
        for el in measure:
            if el.tag in ("backup", "forward"):
                cursor += Fraction(int(el.findtext("duration"))*4, divisions) * (1 if el.tag == "forward" else -1)
            elif el.tag == "note" and el.find("chord") is None:
                cursor += Fraction(int(el.findtext("duration", "0"))*4, divisions)
            elif el.tag == "harmony":
                kind = el.findtext("kind")
                if kind == "none":
                    chord = "N.C."
                else:
                    chord = pitch(el, "root") + suffixes[kind]
                    if el.find("bass") is not None:
                        chord += "/" + pitch(el, "bass")
                at = cursor + Fraction(int(el.findtext("offset", "0"))*4, divisions)
                if at.denominator != 1 or not 0 <= at < 16:
                    raise ValueError(f"Posizione armonica non valida: {at}")
                changes.append((int(at),chord))
        # Lo stesso accordo può essere ripetuto sui due pentagrammi.
        changes = sorted(set(changes))
        if not changes or changes[0][0] > 0:
            changes.insert(0,(0,current))
        current = changes[-1][1]
        row["chords"] = [c for _,c in changes]
        row["chordOffsets"] = [t for t,_ in changes]



def build(source):
    from copy import deepcopy
    from boom_boom import join_syllables
    rows, key, tempo = read(source)
    add_harmonies(rows,source)
    verses = []
    for measure in load_original(source).find("part").findall("measure"):
        lines = defaultdict(list)
        for lyric in measure.findall("note/lyric"):
            text = lyric.findtext("text", "")
            if text:
                lines[lyric.attrib.get("number","1")].append((lyric.findtext("syllabic","single"),text))
        verses.append({k:join_syllables(v) for k,v in lines.items()})
    order = list(range(62)) + list(range(26,35)) + list(range(62,90))
    expanded, visits = [], defaultdict(int)
    for index in order:
        visits[index] += 1
        row = deepcopy(rows[index])
        lines = verses[index]
        text = lines.get(str(visits[index]),lines.get("1",""))
        if text:
            row["lyrics"] = [text]
        expanded.append(row)
    parts, start = [], 0
    while start < len(expanded):
        end = min(start+12,len(expanded))
        while end < len(expanded) and any("_" in expanded[end-1].get(f,"").split()[-1] for f in ("rh","rh2","lh") if expanded[end-1].get(f)):
            end += 1
        chunk=expanded[start:end]
        parts.append({"id":len(parts)+1,"title":f"Parte {len(parts)+1}" if end<len(expanded) else "Finale","subtitle":f"Battute originali {chunk[0]['sourceNumber']}–{chunk[-1]['sourceNumber']}","focus":"Linea melodica e accompagnamento del pianoforte","tempo":tempo,"firstMeasure":chunk[0]["sourceNumber"],"tips":["La melodia della parte separata è conservata come seconda voce della destra.","Il testo segue le strofe nelle due esecuzioni della sezione ripetuta."],"measures":chunk})
        start=end
    return {"slug":"walk-on-the-wild-side-musescore","title":"Walk on the Wild Side","composer":"Lou Reed","collection":"musescore","credit":"Importato dal MusicXML fornito, conservando la linea melodica separata e le due mani del pianoforte.","mode":"major","videoKey":key,"baseKey":key,"beats":4,"timeSignature":"4/4","swing":False,"progression":[],"links":[{"label":"Scarica il file MuseScore originale (.mxl)","url":"/scores/musescore/walk-on-the-wild-side-lou-reed.mxl"}],"fullTips":["90 battute scritte in 4/4, Do maggiore, a 94 BPM.","Le parentesi delle volte nel file sono incoerenti: la prima volta è chiusa alla 36, ma il ritornello termina alla 62. Si interpreta 36–62 come prima volta e 63 come seconda.","Percorso adottato: 1–62, ritorno 27–35, poi 63–90. Totale: 99 battute eseguite.","Conservati la melodia separata, il pianoforte, gli accordi e il testo delle strofe. Le dinamiche e i timbri originali non sono riprodotti automaticamente."],"parts":parts}


if __name__ == "__main__":
    parser=argparse.ArgumentParser(description="Importa Walk on the Wild Side con melodia e pianoforte")
    parser.add_argument("source",type=Path)
    parser.add_argument("output",type=Path)
    args=parser.parse_args()
    song=build(args.source)
    args.output.write_text('// Importato dal MusicXML fornito; melodia e pianoforte, volte interpretate nelle note.\nimport type { Song } from "../../score";\n\nexport const walkOnTheWildSideMusescore: Song = '+json.dumps(song,ensure_ascii=False,indent=2)+';\n',encoding="utf-8")
    print(json.dumps({"measures":sum(len(p["measures"]) for p in song["parts"]),"source_sha256":hashlib.sha256(args.source.read_bytes()).hexdigest()}))
