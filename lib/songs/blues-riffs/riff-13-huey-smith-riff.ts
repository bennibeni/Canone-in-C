// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 13: Huey Smith–Type Riff.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r13_huey_smith_riff: Song = {
  slug: "riff-13-huey-smith-riff",
  title: "13 · Huey Smith–Type Riff",
  composer: "Ed Baker",
  credit: "Esempio 13 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C"],
  fullTips: ["Dal libro: Questo lick è il tipo di figura che Professor Longhair e Huey Smith suonavano spesso. A e B sono variazioni del riff originale: nota i diversi modi in cui è suddiviso il movimento. Conta in crome dritte.", "Tre versioni dello stesso lick (13, 13a, 13b): cambiano solo i punti in cui cade il movimento. Le terze Mi♭ → Mi/Sol arrivano con l'acciaccatura (dito 3), poi Fa/La e la discesa Do – Mi – Do (terzina), La, Sol.", "Crome dritte: niente swing."],
  parts: [
    {
      id: 1,
      title: "Il lick e le variazioni",
      subtitle: "13, 13a, 13b",
      focus: "Battute 1–3",
      tempo: 96,
      firstMeasure: 1,
      tips: ["Battuta 1 = riff originale, 2 = variazione A (semicrome sincopate), 3 = variazione B (le terze Mi♭/Sol e Mi/Sol suonate entrambe).", "La sinistra: Do grave puntato, Mi legato, Sol."],
      measures: [
        { chords: ["C"], rh: "r:2 G4:2 Eb5~E5+G5:2 F5+A5:2 Eb5~E5+G5:2 [C5 E5 C5]:2 A4:2 G4:2", rf: "1 3/5 3/5 3/5 2 3 2 1 1", lh: "C2:6 E2:6 G2:4", lf: "5 3 1" },
        { chords: ["C"], rh: "r:3 G4:1 Eb5~E5+G5:1 F5+A5:3 Eb5~E5+G5:2 C5:2 A4:2 G4:2", rf: "1 3/5 3/5 3/5 2 1 1", lh: "C2:6 E2:6 G2:4", lf: "5 3 1" },
        { chords: ["C"], rh: "r:2 Eb5+G5:2 E5+G5:2 F5+A5:2 Eb5~E5+G5:2 [C5 E5 C5]:2 A4:2 G4:2", rf: "3/5 3/5 3/5 3/5 2 3 2 1 1", lh: "C2:6 E2:6 G2:4", lf: "5 3 1" },
      ],
    },
  ],
};
