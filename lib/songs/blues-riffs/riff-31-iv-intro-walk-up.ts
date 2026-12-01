// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 31: IV Intro Walk-Up.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r31_iv_intro_walk_up: Song = {
  slug: "riff-31-iv-intro-walk-up",
  title: "31 · IV Intro Walk-Up",
  composer: "Ed Baker",
  credit: "Esempio 31 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C7"],
  fullTips: ["Dal libro: Ecco un altro riff molto comune, usato come walk-up verso l'accordo di IV, come introduzione e come assolo. Ray Charles, Dr. John e innumerevoli altri lo usano. Queste note sono specifiche dell'accordo che stai suonando: in questo caso Do7.", "Le due mani suonano la stessa linea in ottave, a due ottave di distanza: Do – Si♭ – La – Sol scendendo, poi Mi♭ – Mi ripetuti (la terza bemolle che scivola sulla terza).", "Le note sono quelle di Do7: per usarlo su un altro accordo trasportalo sulla sua fondamentale."],
  parts: [
    {
      id: 1,
      title: "Il walk-up",
      subtitle: "Do7",
      focus: "Battute 1–2",
      tempo: 84,
      firstMeasure: 1,
      tips: ["Crome dritte; tieni le ottave della destra con 1 e 5."],
      measures: [
        { chords: ["C7"], rh: "C5+C6:2 Bb4+Bb5:2 A4+A5:2 G4+G5:2 Eb4+Eb5:2 E4+E5:2 Eb4+Eb5:2 E4+E5:2", lh: "C3+C4:2 Bb2+Bb3:2 A2+A3:2 G2+G3:2 Eb2+Eb3:2 E2+E3:2 Eb2+Eb3:2 E2+E3:2" },
        { chords: ["C7"], rh: "C5+C6:2 Bb4+Bb5:2 A4+A5:2 G4+G5:2 Eb4+Eb5:2 E4+E5:2 Eb4+Eb5:2 E4+E5:2", lh: "C3+C4:2 Bb2+Bb3:2 A2+A3:2 G2+G3:2 Eb2+Eb3:2 E2+E3:2 Eb2+Eb3:2 E2+E3:2" },
      ],
    },
  ],
};
