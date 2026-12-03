// «The Pentatonic scale»: la pentatonica maggiore di Fa, la blue note La♭ e la melodia blues
// in 12 battute «swing 8's» dall'immagine fornita da Ben. Sinistra e diteggiature proposte.
import type { Song } from "../../score";

export const pentatonica: Song = {
  slug: "the-pentatonic-scale",
  title: "The Pentatonic scale",
  composer: "Esercizio",
  credit: "Melodia dall'esempio «swing 8's»; le parti 1–2, la sinistra e le diteggiature sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "F",
  baseKey: "F",
  progression: ["F7", "Bb7", "F7", "C7", "Bb7", "F7"],
  fullTips: [
    "La pentatonica maggiore di Fa (Fa, Sol, La, Do, Re) con l'aggiunta del La♭, la blue note.",
    "Prima la scala da sola (parti 1 e 2), poi la melodia blues in 12 battute costruita con quelle note (parte 3).",
    "Il giro è quello di «The Blues»: Fa7, Si♭7, Fa7, Do7, Si♭7, Fa7.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · La scala pentatonica di Fa",
      subtitle: "Fa – Sol – La – Do – Re, su e giù",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["La pentatonica maggiore di Fa ha cinque note: Fa, Sol, La, Do, Re (la scala maggiore senza il Si♭ e il Mi).", "Il pollice passa sotto sul Do salendo e torna sul Do scendendo: 1-2-3, 1-2-3.", "Senza semitoni, ogni nota della scala sta bene sopra l'accordo di Fa: per questo è la base di tante melodie blues e rock."],
      measures: [
        { chords: ["F7"], rh: "F4:2 G4:2 A4:2 C5:2 D5:2 F5:2 D5:2 C5:2", rf: "1 2 3 1 2 3 2 1", lh: "F2+Eb3:16", lf: "5/1" },
        { chords: ["F7"], rh: "A4:2 G4:2 F4:4 r:8", rf: "3 2 1", lh: "F2+Eb3:16", lf: "5/1" },
      ],
    },
    {
      id: 2,
      title: "2 · Con la blue note",
      subtitle: "Si aggiunge il La♭",
      focus: "Battute 3–4",
      tempo: 80,
      firstMeasure: 3,
      tips: ["Il La♭ (terza minore) tra Sol e La è la «blue note»: scivola dal La♭ al La con lo stesso dito.", "Nella melodia della parte 3 il La♭ compare spesso, a volte risolto sul La come qui."],
      measures: [
        { chords: ["F7"], rh: "F4:2 G4:2 Ab4:2 A4:2 C5:2 D5:2 F5:2 D5:2", rf: "1 2 3 3 1 2 4 2", lh: "F2+Eb3:16", lf: "5/1" },
        { chords: ["F7"], rh: "C5:4 A4:2 Ab4:2 G4:2 F4:2 r:4", rf: "1 4 3 2 1", lh: "F2+Eb3:16", lf: "5/1" },
      ],
    },
    {
      id: 3,
      title: "3 · Swing 8's",
      subtitle: "Melodia blues in 12 battute sulla pentatonica",
      focus: "Battute 5–16",
      tempo: 96,
      firstMeasure: 5,
      swing: true,
      tips: ["La melodia usa solo le note della pentatonica di Fa (Fa, Sol, La, Do, Re) più la blue note La♭.", "Lo stesso motivo (Re – La♭ – Sol – Fa – Re) torna sulle battute 1, 3 e 5, anche quando l'accordo diventa Si♭7.", "Crome swing (lunga–corta) e note legate in levare: lascia respirare le pause, soprattutto nelle battute 7–8 e 12.", "La sinistra (fondamentale e settima tenute) non è nell'esempio: è una proposta per dare l'armonia."],
      measures: [
        { chords: ["F7"], rh: "r:4 D5:4 Ab4:2 G4:2 F4:2 D4:2", rf: "5 3 2 1 2", lh: "F2+Eb3:16", lf: "5/1" },
        { chords: ["F7"], rh: "F4:4 Ab4:2 A4_:2 A4:4 r:4", rf: "1 3 3 3", lh: "F2+Eb3:16", lf: "5/1" },
        { chords: ["F7"], rh: "r:4 D5:4 Ab4:2 G4:2 F4:2 D4:2", rf: "5 3 2 1 2", lh: "F2+Eb3:16", lf: "5/1" },
        { chords: ["F7"], rh: "F4:4 G4:2 D4_:2 D4:2 C4_:2 C4:4", rf: "4 5 2 2 1 1", lh: "F2+Eb3:16", lf: "5/1" },
        { chords: ["Bb7"], rh: "r:4 D5:4 Ab4:2 G4:2 F4:2 D4:2", rf: "5 3 2 1 2", lh: "Bb2+Ab3:16", lf: "5/1" },
        { chords: ["Bb7"], rh: "F4:4 G4:2 Ab4_:2 Ab4:2 G4:2 F4:2 C4_:2", rf: "1 2 3 3 2 1 2", lh: "Bb2+Ab3:16", lf: "5/1" },
        { chords: ["F7"], rh: "C4:8 r:8", rf: "2", lh: "F2+Eb3:16", lf: "5/1" },
        { chords: ["F7"], rh: "r:16", rf: "", lh: "F2+Eb3:16", lf: "5/1" },
        { chords: ["C7"], rh: "r:2 F5:2 G5:2 F5:2 G5:2 F5:2 D5:4", rf: "4 5 4 5 4 2", lh: "C3+Bb3:16", lf: "5/1" },
        { chords: ["Bb7"], rh: "C5:4 D5:2 Ab4_:2 Ab4:2 G4:2 F4:2 D4:2", rf: "2 3 1 1 2 1 3", lh: "Bb2+Ab3:16", lf: "5/1" },
        { chords: ["F7"], rh: "F4:16", rf: "1", lh: "F2+Eb3:16", lf: "5/1" },
        { chords: ["F7"], rh: "r:16", rf: "", lh: "F2+Eb3:16", lf: "5/1" },
      ],
    },
  ],
};
