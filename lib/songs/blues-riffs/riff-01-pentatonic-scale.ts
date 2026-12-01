// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 1: The Pentatonic Scale.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r01_pentatonic_scale: Song = {
  slug: "riff-01-pentatonic-scale",
  title: "1 · The Pentatonic Scale",
  composer: "Ed Baker",
  credit: "Esempio 1 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C"],
  fullTips: ["Dal libro: La scala pentatonica si usa moltissimo nel blues. È una scala di cinque suoni formata dai gradi 1, 2, 3, 5 e 6 della scala maggiore. Tra i gradi 2-3 e 5-6 si aggiungono note di passaggio.", "La scala pentatonica maggiore di Do: Do – Re – Mi – Sol – La (gradi 1, 2, 3, 5, 6). Il libro aggiunge due note di passaggio: Mi♭ tra Re e Mi, La♭ tra Sol e La.", "Diteggiatura del libro: si parte con il 2 sul Do, il pollice passa sotto sul Mi e sul La."],
  parts: [
    {
      id: 1,
      title: "La scala",
      subtitle: "Pentatonica di Do con le note di passaggio",
      focus: "Battute 1–8",
      tempo: 72,
      firstMeasure: 1,
      tips: ["Semibrevi: suona lentamente e ascolta il colore del Mi♭ e del La♭ (blue note) prima di risolvere su Mi e La."],
      measures: [
        { chords: ["C"], rh: "C4:16", rf: "2", lh: "r:16" },
        { chords: ["C"], rh: "D4:16", rf: "3", lh: "r:16" },
        { chords: ["C"], rh: "Eb4:16", rf: "4", lh: "r:16" },
        { chords: ["C"], rh: "E4:16", rf: "1", lh: "r:16" },
        { chords: ["C"], rh: "G4:16", rf: "2", lh: "r:16" },
        { chords: ["C"], rh: "Ab4:16", rf: "3", lh: "r:16" },
        { chords: ["C"], rh: "A4:16", rf: "1", lh: "r:16" },
        { chords: ["C"], rh: "C5:16", rf: "2", lh: "r:16" },
      ],
    },
  ],
};
