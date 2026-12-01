// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 29: I-IV Walk-Up #2.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r29_i_iv_walk_up_2: Song = {
  slug: "riff-29-i-iv-walk-up-2",
  title: "29 · I-IV Walk-Up #2",
  composer: "Ed Baker",
  credit: "Esempio 29 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C", "F", "C"],
  fullTips: ["Dal libro: Anche 'Fess (Professor Longhair) usava volentieri questo lick: è una variazione del precedente. Il lick è diviso tra le due mani, e devi sentire più peso all'inizio di ogni gruppo di tre note. Suona benissimo con un feeling molto sincopato.", "Il lick è diviso tra le due mani: nella battuta 2 destra e sinistra si alternano a semicrome, sempre a gruppi di tre.", "Battuta 3: l'accordo Do–La–Do con le barrette sul gambo è in tremolo: alterna velocemente le note dell'accordo."],
  parts: [
    {
      id: 1,
      title: "Il walk-up",
      subtitle: "Do → Fa → Do",
      focus: "Battute 1–4",
      tempo: 70,
      firstMeasure: 1,
      tips: ["Battute 1 e 3: lo stesso disegno del basso (fondamentale, terza legata, quinta) sul Do e sul Fa.", "Battuta 2: Sol, Si♭, Si, Do in ottava nelle due mani: il walk-up vero e proprio."],
      measures: [
        { chords: ["C"], rh: "r:2 [C4 E4 C4]:2 A3:2 G3:2 C4+Eb4:2 C4+E4:2 C4+Eb4:2 C4+E4:2", rf: "2 3 2 1 1 2/3 2/3 2/3 2/3", lh: "C2:6 E2:6 G2:4" },
        { chords: ["C"], rh: "r:1 C4:1 C5:1 r:1 E4:1 E5:1 r:1 G4:1 G5:2 Bb4+Bb5:2 B4+B5:2 C5+C6:2", lh: "C2+C3:1 r:2 E2+E3:1 r:2 G2+G3:4 Bb2+Bb3:2 B2+B3:2 C3+C4:2" },
        { chords: ["F"], rh: "r:2 Ab4~C4+A4+C5*:6 [C4+G4 B4 G4]:2 C4:2 F4+A4:2 C4:2", rf: "1/3/5 1/2 4 2 1 2/4 1", lh: "F2:6 A2:6 C3:4" },
        { chords: ["C"], rh: "Eb4~E4+G4:16", rf: "2/3", lh: "C2:16" },
      ],
    },
  ],
};
