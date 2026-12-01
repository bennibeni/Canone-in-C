// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 7: Altered Notes.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r07_altered_notes: Song = {
  slug: "riff-07-altered-notes",
  title: "7 · Altered Notes",
  composer: "Ed Baker",
  credit: "Esempio 7 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "Ab",
  baseKey: "Ab",
  swing: true,
  progression: ["Ab", "Db"],
  fullTips: ["Dal libro: Un uso comune della terza bemolle, della quinta bemolle, della settima e della sospensione piena (Re♭/La♭). Tieni la semiminima della destra per tutto il movimento. Controlla la diteggiatura!", "La destra suona due voci: la nota acuta (semiminima, dito 3 o 5) resta tenuta per tutto il movimento mentre sotto scorre la terzina, che parte dalla nota alterata (Si♮ = terza bemolle di La♭, Re♮ = quinta bemolle)."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "La♭ – Re♭",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Primo e terzo movimento: semiminima tenuta sopra (3, poi 5) e terzina sotto (1-2-1, poi 2-3-1). Secondo e quarto: la sospensione piena con le dita 2 e 4.", "La sinistra: basso e quinta / basso e sesta, crome continue."],
      measures: [
        { chords: ["Ab", "Db/Ab", "Ab7", "Db/Ab"], rh: "[B3 C4 Ab3]:4 Db4+F4:4 [D4 Eb4 Ab3]:4 Db4+F4:4", rf: "1 2 1 2/4 2 3 1 2/4", lh: "Ab2+Eb3:2 Ab2+Eb3:2 Ab2+F3:2 Ab2+F3:2 Ab2+Eb3:2 Ab2+Eb3:2 Ab2+F3:2 Ab2+F3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1", rh2: "Eb4:4 r:4 Gb4:4 r:4", rf2: "3 5" },
        { chords: ["Db", "Gb/Db", "Db7", "Gb/Db"], rh: "[E4 F4 Db4]:4 Gb4+Bb4:4 [G4 Ab4 Db4]:4 Gb4+Bb4:4", rf: "1 2 1 2/4 2 3 1 2/4", lh: "Db3+Ab3:2 Db3+Ab3:2 Db3+Bb3:2 Db3+Bb3:2 Db3+Ab3:2 Db3+Ab3:2 Db3+Bb3:2 Db3+Bb3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1", rh2: "Ab4:4 r:4 B4:4 r:4", rf2: "3 5" },
      ],
    },
  ],
};
