// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 9: Jimmy Yancey–Type Parallel 3rds.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r09_jimmy_yancey_parallel_3rds: Song = {
  slug: "riff-09-jimmy-yancey-parallel-3rds",
  title: "9 · Jimmy Yancey–Type Parallel 3rds",
  composer: "Ed Baker",
  credit: "Esempio 9 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C"],
  fullTips: ["Dal libro: Jimmy Yancey, noto pianista di Chicago, suona questo celebre riff usando la terza bemolle, la quinta bemolle e la sospensione piena (Fa/Do). Nota il movimento delle terze parallele.", "Le terze parallele Mi♭/Sol♭ → Mi/Sol scivolano con le dita 2 e 3; in mezzo Fa/La (la sospensione piena) e il Do grave con il pollice.", "Il Mi♭/Sol♭ alla fine della battuta è in levare e porta al Mi/Sol della battuta dopo."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "Do",
      focus: "Battute 1–4",
      tempo: 84,
      firstMeasure: 1,
      tips: ["La sinistra: Do grave, poi Do – Mi, Sol, Mi – Sol (il basso «a passi» di Yancey). Il Do finale ha la corona."],
      measures: [
        { chords: ["C"], rh: "E4+G4:2 C4:2 F4+A4:2 Eb4+Gb4:2 E4+G4:2 C4:4 Eb4+Gb4:2", rf: "2/3 1 2/4 2/3 2/3 1 2/3", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "E4+G4:2 C4:2 F4+A4:2 Eb4+Gb4:2 E4+G4:2 C4:4 Eb4+Gb4:2", rf: "2/3 1 2/4 2/3 2/3 1 2/3", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "E4+G4:2 C4:2 F4+A4:2 Eb4+Gb4:2 E4+G4:2 C4:4 Eb4+Gb4:2", rf: "2/3 1 2/4 2/3 2/3 1 2/3", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "E4+G4:2 C4:2 F4+A4:2 Eb4+Gb4:2 E4+G4:2 C4:6", rf: "2/3 1 2/4 2/3 2/3 1", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
      ],
    },
  ],
};
