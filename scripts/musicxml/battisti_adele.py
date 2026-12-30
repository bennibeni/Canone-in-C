"""Importa i due spartiti pianistici forniti, con diteggiature proposte."""
import argparse
from collections import defaultdict
from fractions import Fraction as Q
import hashlib
import json
from pathlib import Path
import re

from import_musescore import load_score, KEYS, STEPS, FIGURES
from fingering import chord_states, note_cost, _pair_cost, trans
from boom_boom import join_syllables


def midi(name):
    match = re.fullmatch(r"([A-G])([#b]*)(-?\d+)", name)
    letter, accidental, octave = match.groups()
    return STEPS[letter] + accidental.count("#") - accidental.count("b") + (int(octave) + 1) * 12


def assign_fingers(notes, hand):
    """Diteggiatura con vincoli sulle note tenute, anche fra voci diverse."""
    selected = [n for n in notes if n["hand"] == hand]
    onsets = sorted({n["absolute"] for n in selected})
    previous_pitches, costs, history = [], {}, []
    for at in onsets:
        sounding = [n for n in selected if n["absolute"] <= at < n["absolute"] + n["duration"]]
        pitches = sorted({n["midi"] for n in sounding})
        held = {n["midi"] for n in sounding if n["absolute"] < at or n["stop"]}
        if len(pitches) > 5:
            raise ValueError(f"Più di cinque note contemporanee nella mano {hand} a {at}")
        states = chord_states(pitches, hand)
        if len(pitches) == 2 and pitches[1] - pitches[0] == 12:
            states = [(1, 5)] if hand == "R" else [(5, 1)]
        local = {}
        for state in states:
            local[state] = sum(note_cost(f, p) for f, p in zip(state, pitches))
            local[state] += sum(_pair_cost(state[i], pitches[i], state[j], pitches[j], hand)
                                for i in range(len(state)) for j in range(i + 1, len(state)))
        next_costs, back = {}, {}
        for state in states:
            if not costs:
                next_costs[state], back[state] = local[state], None
                continue
            options = []
            for old, cost in costs.items():
                old_map = dict(zip(previous_pitches, old))
                new_map = dict(zip(pitches, state))
                if any(p not in old_map or new_map[p] != old_map[p] for p in held):
                    continue
                options.append((cost + trans(old, previous_pitches, state, pitches, hand) + local[state], old))
            if options:
                next_costs[state], back[state] = min(options)
        if not next_costs:
            raise ValueError(f"Nessuna diteggiatura coerente per {hand} a {at}")
        history.append((at, pitches, back))
        previous_pitches, costs = pitches, next_costs
    if not history:
        return
    state = min(costs, key=costs.get)
    assignments = {}
    for at, pitches, back in reversed(history):
        assignments[at] = dict(zip(pitches, state))
        state = back[state]
    for note in selected:
        note["finger"] = assignments[note["absolute"]][note["midi"]]


def encode(events):
    tokens, fingers = [], []
    def pitch_text(event, continuing=False):
        return "+".join(n["pitch"] + ("_" if continuing or n["tie"] else "") for n in event["notes"]) or "r"
    def add_fingers(event):
        if event["notes"]:
            fingers.append("/".join(str(n["finger"]) for n in event["notes"]))
    i = 0
    while i < len(events):
        event = events[i]
        if event.get("tuplet"):
            group = []
            while i < len(events) and events[i].get("tuplet"):
                if group and events[i].get("ts"):
                    break
                group.append(events[i])
                i += 1
                if group[-1].get("te"):
                    break
            total = sum(e["duration"] for e in group)
            unit = min(e["duration"] for e in group)
            weights = [e["duration"] / unit for e in group]
            if total.denominator != 1 or any(w.denominator != 1 for w in weights):
                raise ValueError(f"Gruppo irregolare non rappresentabile: {group}")
            inner = []
            for e, weight in zip(group, weights):
                inner.append(pitch_text(e) + (f":{int(weight)}" if weight != 1 else ""))
                add_fingers(e)
            tokens.append("[" + " ".join(inner) + f"]:{int(total)}")
            continue
        left = event["duration"]
        while left:
            if left.denominator not in (1, 2, 4):
                raise ValueError(f"Durata irregolare senza gruppo: {left}")
            piece = next(d for d in FIGURES if d <= left)
            tokens.append(f"{pitch_text(event, left > piece)}:{float(piece):g}")
            add_fingers(event)
            left -= piece
        i += 1
    return " ".join(tokens), " ".join(fingers)


def read_piano(source):
    root = load_score(source)
    xml_measures = root.find("part").findall("measure")
    rows, all_notes, divisions, fifths = [], [], 1, 0
    keys, tempi, duplicate_count = [], [], 0
    for index, measure in enumerate(xml_measures):
        number = int(measure.attrib["number"])
        divisions = int(measure.findtext("attributes/divisions", str(divisions)))
        key = measure.find("attributes/key")
        if key is not None:
            fifths = int(key.findtext("fifths"))
            keys.append((number, fifths))
        cursor = last = maximum = Q(0)
        groups, seen, changes = defaultdict(list), set(), []
        for el in measure:
            if el.tag in ("backup", "forward"):
                cursor += Q(int(el.findtext("duration")) * 4, divisions) * (1 if el.tag == "forward" else -1)
            elif el.tag == "direction":
                sound = el.find("sound[@tempo]")
                if sound is not None:
                    tempi.append((number, cursor, float(sound.attrib["tempo"])))
            elif el.tag == "harmony":
                kind = el.findtext("kind")
                if kind == "none":
                    chord = "N.C."
                else:
                    alter = int(el.findtext("root/root-alter", "0"))
                    chord = el.findtext("root/root-step") + ("#" * alter if alter > 0 else "b" * -alter)
                    chord += {"major": "", "minor": "m", "dominant": "7", "augmented-seventh": "7+"}[kind]
                at = cursor + Q(int(el.findtext("offset", "0")) * 4, divisions)
                changes.append((float(at) if at.denominator != 1 else int(at), chord))
            elif el.tag == "note":
                duration = Q(int(el.findtext("duration", "0")) * 4, divisions)
                start = last if el.find("chord") is not None else cursor
                if el.find("chord") is None:
                    cursor += duration
                last, maximum = start, max(maximum, start + duration)
                staff, voice = int(el.findtext("staff", "1")), el.findtext("voice", "1")
                field = "rh" if staff == 1 else "lh" if voice == "5" else "lh2"
                pitch = el.find("pitch")
                name = None
                if pitch is not None:
                    alter = int(pitch.findtext("alter", "0"))
                    name = pitch.findtext("step") + ("#" * alter if alter > 0 else "b" * -alter) + pitch.findtext("octave")
                # La voce 7 contiene solo una pausa e un La2 duplicato in unisono.
                if voice == "7" and name is None:
                    continue
                ties = {e.attrib["type"] for e in el.findall("tie")}
                identity = (staff, start, duration, name, tuple(sorted(ties)))
                if name is not None and identity in seen:
                    duplicate_count += 1
                    continue
                seen.add(identity)
                note = {"pitch": name, "duration": duration, "tie": "start" in ties, "stop": "stop" in ties,
                        "tuplet": el.find("time-modification") is not None,
                        "ts": el.find("notations/tuplet[@type='start']") is not None,
                        "te": el.find("notations/tuplet[@type='stop']") is not None}
                if name is not None:
                    note.update({"midi": midi(name), "hand": "R" if staff == 1 else "L", "absolute": index * 16 + start})
                    all_notes.append(note)
                groups[(field, start)].append(note)
        if maximum != 16:
            raise ValueError(f"Battuta {number}: durata inattesa {maximum}")
        row = {"sourceNumber": number, "chords": [c for _, c in sorted(changes)], "chordOffsets": [t for t, _ in sorted(changes)]}
        fields = {}
        for field in ("rh", "lh", "lh2"):
            events, at, pitched = [], Q(0), False
            for (name, start), chord in sorted(groups.items()):
                if name != field:
                    continue
                durations = {n["duration"] for n in chord}
                if len(durations) != 1 or start < at:
                    raise ValueError(f"Battuta {number}: voci sovrapposte in {field}")
                if start > at:
                    events.append({"duration": start - at, "notes": []})
                notes = sorted([n for n in chord if n["pitch"] is not None], key=lambda n: n["midi"])
                duration = durations.pop()
                events.append({"duration": duration, "notes": notes,
                               **{k: chord[0][k] for k in ("tuplet", "ts", "te")}})
                at, pitched = start + duration, pitched or bool(notes)
            if at < 16:
                events.append({"duration": 16 - at, "notes": []})
            if field != "lh2" or pitched:
                fields[field] = events
        row["_events"] = fields
        row["_ties_out"] = any(n["tie"] and n["pitch"] is not None and start + n["duration"] == 16
                                for (_, start), chord in groups.items() for n in chord)
        lyric_groups = defaultdict(list)
        for lyric in measure.findall("note/lyric"):
            if lyric.findtext("text"):
                lyric_groups[lyric.attrib.get("number", "1")].append((lyric.findtext("syllabic", "single"), lyric.findtext("text")))
        if lyric_groups:
            row["lyrics"] = [join_syllables(lyric_groups[k]) for k in sorted(lyric_groups)]
        rows.append(row)
    for hand in ("R", "L"):
        assign_fingers(all_notes, hand)
    current = None
    for row in rows:
        if current and (not row["chordOffsets"] or row["chordOffsets"][0] > 0):
            row["chords"].insert(0, current)
            row["chordOffsets"].insert(0, 0)
        if row["chords"]:
            current = row["chords"][-1]
        for field, events in row.pop("_events").items():
            row[field], row[{"rh": "rf", "lh": "lf", "lh2": "lf2"}[field]] = encode(events)
    return root, xml_measures, rows, keys, tempi, duplicate_count


def repeat_order(measures):
    order, start = [], 0
    for i, measure in enumerate(measures):
        repeats = measure.findall("barline/repeat")
        if any(e.attrib["direction"] == "forward" for e in repeats):
            start = i
        order.append(i)
        for repeat in repeats:
            if repeat.attrib["direction"] == "backward":
                order.extend(list(range(start, i + 1)) * (int(repeat.attrib.get("times", "2")) - 1))
    return order


def build(source, kind):
    root, xml_measures, rows, keys, tempi, duplicates = read_piano(source)
    battisti = kind == "battisti"
    expected = 82 if battisti else 103
    if len(rows) != expected or keys != ([(1, 3), (64, 5)] if battisti else [(1, 3)]):
        raise ValueError("File diverso dalla partitura verificata")
    order = list(range(82)) if battisti else repeat_order(xml_measures)
    if len(order) != (82 if battisti else 155):
        raise ValueError("Percorso delle ripetizioni inatteso")
    parts, i = [], 0
    while i < len(order):
        end = min(i + 8, len(order))
        while end < len(order) and rows[order[end - 1]]["_ties_out"]:
            end += 1
        # La modulazione resta all'inizio di una parte dedicata.
        if battisti and i < 63 < end:
            end = 63
        chunk = [{k: v for k, v in rows[j].items() if not k.startswith("_")} for j in order[i:end]]
        first, last = chunk[0]["sourceNumber"], chunk[-1]["sourceNumber"]
        title = f"Parte {len(parts)+1}" if end < len(order) else "Conclusione"
        if battisti and first == 64:
            title = "Modulazione in Si maggiore"
        parts.append({"id": len(parts)+1, "title": title, "firstMeasure": first,
                      "subtitle": f"Battute originali {first}–{last}",
                      "focus": "Melodia e accompagnamento" if battisti else "Accompagnamento pianistico",
                      "tempo": 65 if battisti else 130,
                      "tips": ["Le diteggiature sono proposte per lo studio, con dita coerenti sulle note tenute.",
                               "Studia una mano alla volta e riduci il tempo nei passaggi più ampi."], "measures": chunk})
        i = end
    title = "Il mio canto libero" if battisti else "Someone Like You · accompagnamento"
    slug = "il-mio-canto-libero-musescore" if battisti else "someone-like-you-musescore"
    filename = "il-mio-canto-libero-lucio-battisti.mxl" if battisti else "adele-someone-like-you-klavierbegleitung.mxl"
    tips = [f"{expected} battute scritte in 4/4. Note, pause, legature e voci sono conservate dal file fornito.",
            "Diteggiature proposte per entrambe le mani, coordinate anche fra le voci simultanee della sinistra. Il file originale resta invariato."]
    if battisti:
        tips += ["La maggiore, con modulazione in Si maggiore dalla battuta 64; le altezze seguono i dati sonori MusicXML anche dove è presente un segno d'ottava.",
                 "Tempo principale: semiminima = 65. Alla battuta 20 la fonte indica un rallentamento a 20 fra il terzo e il quarto movimento: questo gesto espressivo va eseguito manualmente.",
                 "Sono conservate le terzine, le due voci della sinistra e il testo presente nel file. Un La2 duplicato all'unisono fra due voci è rappresentato una sola volta.",
                 "Le sigle 7+ sono mantenute come scritte nella fonte. Gli arpeggi verticali, le dinamiche e le corone guidano lo studio ma non sono automatizzati dal lettore."]
    else:
        tips += ["La maggiore, semiminima = 130. È l'accompagnamento per pianoforte di N. Sander: il file non contiene una linea vocale separata e non ne viene aggiunta una.",
                 "Ripetizioni sviluppate secondo i segni del file: 1–16, 26–33, 39–46, 57–64, 83–86 e 87–94 due volte. In totale 155 battute eseguite.",
                 "Mantieni regolari gli arpeggi della destra e prepara i bassi della sinistra senza irrigidire la mano."]
    song = {"slug": slug, "title": title, "composer": "Lucio Battisti" if battisti else "Adele · arr. N. Sander",
            "collection": "musescore", "credit": "Importato dal file MusicXML/MuseScore fornito; diteggiature proposte per lo studio.",
            "mode": "major", "baseKey": KEYS[keys[0][1]], "videoKey": KEYS[keys[0][1]], "beats": 4,
            "progression": list(dict.fromkeys(c for row in rows for c in row["chords"])),
            "links": [{"label": "Scarica il file MuseScore originale (.mxl)", "url": "/scores/musescore/" + filename}],
            "fullTips": tips, "parts": parts}
    return song, order


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("kind", choices=("battisti", "adele"))
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    song, order = build(args.source, args.kind)
    symbol = "ilMioCantoLiberoMusescore" if args.kind == "battisti" else "someoneLikeYouMusescore"
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text('// Importato dal MusicXML fornito; diteggiature proposte per entrambe le mani.\nimport type { Song } from "../../score";\n\nexport const ' + symbol + ': Song = ' + json.dumps(song, ensure_ascii=False, indent=2) + ';\n', encoding="utf-8")
    print(json.dumps({"output": str(args.output), "measures": len(order), "parts": len(song["parts"]), "source_sha256": hashlib.sha256(args.source.read_bytes()).hexdigest()}))
