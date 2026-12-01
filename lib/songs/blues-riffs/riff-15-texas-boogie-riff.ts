// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 15: Texas Boogie–Type Riff.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r15_texas_boogie_riff: Song = {
  slug: "riff-15-texas-boogie-riff",
  title: "15 · Texas Boogie–Type Riff",
  composer: "Ed Baker",
  credit: "Esempio 15 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C9", "F/C", "C7"],
  fullTips: ["Dal libro: Johnny Johnson e Dr. John usano spesso questo riff. Il movimento armonico è Do9, Fa/Do, Do7. Funziona bene sia per gli assoli sia per l'accompagnamento.", "Quattro crome nella destra: Re/Si♭ (Do9), Sol, Do/La (Fa/Do), Si♭/Sol (Do7), poi pausa. Nella seconda battuta il Re arriva da un'acciaccatura Re♭."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "Do9 – Fa/Do – Do7",
      focus: "Battute 1–2",
      tempo: 88,
      firstMeasure: 1,
      tips: ["La sinistra: Do/Sol due volte, poi Mi♭ → Mi (la terza bemolle che sale), crome continue."],
      measures: [
        { chords: ["C9", "C9", "F/C", "C7"], rh: "D4+Bb4:2 G4:2 C4+A4:2 Bb3+G4:2 r:8", rf: "1/5 3 1/4 1/3", lh: "C2+G2:2 C2+G2:2 Eb2:2 E2:2 C2+G2:2 C2+G2:2 Eb2:2 E2:2", lf: "5/1 5/1 3 2 5/1 5/1 3 2" },
        { chords: ["C9", "C9", "F/C", "C7"], rh: "Db4~D4+Bb4:2 G4:2 C4+A4:2 Bb3+G4:2 r:8", rf: "1/5 3 1/4 1/3", lh: "C2+G2:2 C2+G2:2 Eb2:2 E2:2 C2+G2:2 C2+G2:2 Eb2:2 E2:2", lf: "5/1 5/1 3 2 5/1 5/1 3 2" },
      ],
    },
  ],
};
