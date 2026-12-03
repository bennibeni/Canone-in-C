// Cinque stili di accompagnamento (swing, gospel, calypso, straight) sulla stessa idea melodica in Do.
// Trascritti dagli esempi stampati forniti da Ben; diteggiature proposte.
import type { Song } from "../../score";

export const cinqueStili: Song = {
  slug: "cinque-stili",
  title: "Cinque stili: swing, gospel, calypso, straight",
  composer: "Esercizio",
  credit: "Dagli esempi «Swing feel», «Gospel feel», «Calypso feel» (Fig. 10) e «Straight feel» (Fig. 11); diteggiature proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C", "F", "G", "Am"],
  fullTips: [
    "La stessa idea melodica in Do suonata in cinque stili: cambia il ritmo (swing, crome dritte, sincopi, accenti) e il modo in cui la sinistra accompagna.",
    "Lo swing è attivo solo nella prima parte; nelle altre le crome sono dritte. La casella «Swing» resta disponibile per provare ogni parte anche nell'altro modo.",
    "La sinistra suona sempre accordi in posizione stretta (5-3-1): Do, Fa, Sol e La minore.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Swing",
      subtitle: "Swing feel: crome lunga–corta",
      focus: "Battute 1–4",
      tempo: 100,
      firstMeasure: 1,
      swing: true,
      tips: ["Le crome si suonano lunga–corta (terzine): è attiva l'opzione «Swing».", "Battute 3–4: il Do acuto e l'accordo della sinistra sono legati alla battuta dopo: tienili senza ribatterli."],
      measures: [
        { chords: ["C"], rh: "C5:6 D5:2 E5:2 E5:2 C5:4", rf: "1 2 3 3 1", lh: "C3+E3+G3:16", lf: "5/3/1" },
        { chords: ["G"], rh: "D5:2 D5:2 B4:4 G4:4 F4:4", rf: "4 4 3 2 1", lh: "G3+B3+D4:16", lf: "5/3/1" },
        { chords: ["C"], rh: "E4:2 C5_:14", rf: "1 5", lh: "C3_+E3_+G3_:16", lf: "5/3/1" },
        { chords: ["C"], rh: "C5:4 r:4 r:8", rf: "5", lh: "C3+E3+G3:4 r:4 r:8", lf: "5/3/1" },
      ],
    },
    {
      id: 2,
      title: "2 · Gospel",
      subtitle: "Gospel feel: rallentando e corona finale",
      focus: "Battute 5–6",
      tempo: 66,
      firstMeasure: 5,
      tips: ["Nel libro la frase rallenta («rall.») verso la fine e l'accordo finale ha la corona: tienilo a piacere. Per rallentare, abbassa il tempo con il cursore.", "Sinistra a minime: Do – Fa (I – IV), poi Do. Il 3 passa sopra il pollice per scendere da Do a Sol."],
      measures: [
        { chords: ["C", "F"], rh: "r:4 E5:2 F5:2 E5:2 C5:2 G4:2 F4:2", rf: "3 4 3 1 3 2", lh: "C3+E3+G3:8 F3+A3+C4:8", lf: "5/3/1 5/3/1" },
        { chords: ["C"], rh: "E4+C5:16", rf: "1/5", lh: "C3+E3+G3:16", lf: "5/3/1" },
      ],
    },
    {
      id: 3,
      title: "3 · Calypso",
      subtitle: "Calypso feel: crome dritte e sincopi",
      focus: "Battute 7–10",
      tempo: 108,
      firstMeasure: 7,
      tips: ["Crome dritte: la sincope sta nelle note legate a metà battuta (Re nella battuta 2, Fa nella battuta 3).", "Stessa melodia dello swing, ma più saltellante: accenta leggermente le note che arrivano in anticipo."],
      measures: [
        { chords: ["C"], rh: "C5:6 D5:2 E5:2 E5:2 C5:4", rf: "1 2 3 3 1", lh: "C3+E3+G3:16", lf: "5/3/1" },
        { chords: ["F"], rh: "A4:4 C5:2 D5:4 C5:2 B4:2 A4:2", rf: "2 3 4 3 2 1", lh: "F3+A3+C4:16", lf: "5/3/1" },
        { chords: ["G"], rh: "G4:4 A4:2 F4:4 F4:2 G4:4", rf: "2 3 1 1 2", lh: "G3+B3+D4:16", lf: "5/3/1" },
        { chords: ["C"], rh: "E4:12 r:4", rf: "1", lh: "C3+E3+G3:16", lf: "5/3/1" },
      ],
    },
    {
      id: 4,
      title: "4 · Straight con accenti",
      subtitle: "Straight feel: 3 + 3 + 2",
      focus: "Battute 11–12",
      tempo: 108,
      firstMeasure: 11,
      tips: ["Accenta le note puntate (nel libro hanno l'accento «>»): il ritmo puntata + croma dà la spinta 3 + 3 + 2.", "Le due mani suonano insieme lo stesso ritmo: è un esercizio di coordinazione. Le due battute si ripetono: attiva «Ripeti»."],
      measures: [
        { chords: ["C", "F"], rh: "C5:6 C5:2 F5:6 F5:2", rf: "1 1 4 4", lh: "C3+E3+G3:6 C3+E3+G3:2 F3+A3+C4:6 F3+A3+C4:2", lf: "5/3/1 5/3/1 5/3/1 5/3/1" },
        { chords: ["G", "F"], rh: "G5:6 G5:2 F5:2 G5:2 F5:4", rf: "5 5 4 5 4", lh: "G3+B3+D4:6 G3+B3+D4:2 F3+A3+C4:4 F3+A3+C4:4", lf: "5/3/1 5/3/1 5/3/1 5/3/1" },
      ],
    },
    {
      id: 5,
      title: "5 · Straight sincopato",
      subtitle: "Straight feel: anticipo legato",
      focus: "Battute 13–14",
      tempo: 100,
      firstMeasure: 13,
      tips: ["L'accordo accentato arriva sull'ultima croma del secondo movimento ed è legato: è l'anticipo che fa da sincope.", "Seconda battuta su La minore: la sinistra scende a La–Do–Mi. Le due battute si ripetono: attiva «Ripeti»."],
      measures: [
        { chords: ["C"], rh: "C5:6 C5:4 C5:2 D5:2 C5:2", rf: "1 1 1 2 1", lh: "C3+E3+G3:6 C3+E3+G3:10", lf: "5/3/1 5/3/1" },
        { chords: ["Am"], rh: "A4:6 A4:4 G4:2 A4:2 G4:2", rf: "2 2 1 2 1", lh: "A2+C3+E3:6 A2+C3+E3:10", lf: "5/3/1 5/3/1" },
      ],
    },
  ],
};
