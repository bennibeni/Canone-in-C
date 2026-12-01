// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 26: Pentatonic Turnaround #2.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r26_pentatonic_turnaround_2: Song = {
  slug: "riff-26-pentatonic-turnaround-2",
  title: "26 · Pentatonic Turnaround #2",
  composer: "Ed Baker",
  credit: "Esempio 26 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "Bb",
  baseKey: "Bb",
  progression: ["F", "Bb", "F"],
  fullTips: ["Dal libro: È il tipo di variazione che Otis Spann suonerebbe sul turnaround precedente.", "La versione «alla Otis Spann»: anche la sinistra suona in ottave, due ottave sotto la destra, e le due mani salgono insieme.", "Battuta 3: Si♭ puntato con il Fa acuto in semicroma, poi ottave che scendono fino al Re♭–Re."],
  parts: [
    {
      id: 1,
      title: "Il turnaround",
      subtitle: "Fa → Si♭ → Fa",
      focus: "Battute 1–4",
      tempo: 88,
      firstMeasure: 1,
      tips: ["Battuta 1: la terzina veloce La♭–Sol–Fa in ottava, in tutte e due le mani.", "Battuta 4: le ottave di Fa del basso sono sincopate e legate, come la destra."],
      measures: [
        { chords: ["F"], rh: "F4+F5:2 F4+F5:2 F4+F5:2 F4+F5:2 Ab4+Ab5:1 G4+G5:1 F4+F5:2 r:4", lh: "F2+F3:2 F2+F3:2 F2+F3:2 F2+F3:2 Ab2+Ab3:1 G2+G3:1 F2+F3:2 r:4" },
        { chords: ["F"], rh: "F4+F5:2 G4+G5:2 Bb4+Bb5:2 C5+C6:2 Db5+Db6:2 D5+D6:2 F4+F5:2 G4+G5:2", lh: "F2+F3:2 G2+G3:2 Bb2+Bb3:2 C3+C4:2 Db3+Db4:2 D3+D4:2 F2+F3:2 G2+G3:2" },
        { chords: ["Bb"], rh: "Bb4+Bb5:3 F5:1 Bb4+Bb5:2 Ab4+Ab5:2 G4+G5:2 F4+F5:2 Db4+Db5:2 D4+D5:2", lh: "Bb2+Bb3:4 Bb2+Bb3:2 Ab2+Ab3:2 G2+G3:2 F2+F3:2 Db2+Db3:2 D2+D3:2" },
        { chords: ["F"], rh: "Bb3+D4+F4+Bb4:4 F4+F5:2 F4+F5:4 F4+F5:6", lh: "Bb1+Bb2:3 F2+F3:3 F2+F3:4 F2+F3:2 F2+F3:4" },
      ],
    },
  ],
};
