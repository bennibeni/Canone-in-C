// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 28: I-IV Walk-Up #1.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r28_i_iv_walk_up_1: Song = {
  slug: "riff-28-i-iv-walk-up-1",
  title: "28 · I-IV Walk-Up #1",
  composer: "Ed Baker",
  credit: "Esempio 28 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C"],
  fullTips: ["Dal libro: Un classico walk-up di New Orleans verso l'accordo di IV. Professor Longhair usava questo lick, e il suo pupillo Dr. John, fra gli altri, continua a usarlo. Anche se suoni semicrome dritte, il fraseggio è a gruppi di tre.", "Semicrome dritte, ma raggruppate a tre: Do-Do-Do, Mi-Mi-Mi, Sol-Sol-Sol, poi Do acuto ripetuto. Accentua la prima di ogni gruppo.", "La sinistra (ottave di Do) segue lo stesso ritmo 3+3+3+3+4, con le legature che spostano gli accenti."],
  parts: [
    {
      id: 1,
      title: "Il walk-up",
      subtitle: "Do",
      focus: "Battute 1–1",
      tempo: 70,
      firstMeasure: 1,
      tips: ["Conta in semicrome (1-e-&-a) e accentua le note 1, 4, 7, 10 e 13."],
      measures: [
        { chords: ["C"], rh: "C4+C5:1 C4+C5:1 C4+C5:1 E4+E5:1 E4+E5:1 E4+E5:1 G4+G5:1 G4+G5:1 G4+G5:1 C5+C6:1 C5+C6:1 C5+C6:1 C5+C6:1 C5+C6:1 C5+C6:1 C5+C6:1", lh: "C2+C3:3 C2+C3:3 C2+C3:3 C2+C3:3 C2+C3:4" },
      ],
    },
  ],
};
