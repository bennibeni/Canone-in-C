// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 2: Pentatonic Exercise.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r02_pentatonic_exercise: Song = {
  slug: "riff-02-pentatonic-exercise",
  title: "2 · Pentatonic Exercise",
  composer: "Ed Baker",
  credit: "Esempio 2 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C"],
  fullTips: ["Dal libro: L'esercizio pentatonico è un modo di raggruppare le note della scala per assoli e fill. Ci sono due variazioni; la variazione n. 2 comprende le due note di passaggio. Fai scivolare il terzo dito: non spostare la mano.", "Un modo di raggruppare le note della pentatonica per assoli e fill. La nota acuta (Sol, poi Do) resta tenuta con il 5 mentre le altre dita scendono.", "Variazione 2: le note di passaggio Mi♭ e La♭ si «schiacciano» sulla nota vicina: fai scivolare il 3 dal tasto nero al bianco, senza spostare la mano."],
  parts: [
    {
      id: 1,
      title: "L'esercizio",
      subtitle: "Base e due variazioni",
      focus: "Battute 1–3",
      tempo: 66,
      firstMeasure: 1,
      tips: ["Battuta 1: il gruppo base. Battute 2 e 3: le variazioni del libro, con la terzina veloce (Re – Mi – Re, Sol – La – Sol) e, nella 3, le acciaccature Mi♭ e La♭."],
      measures: [
        { chords: ["C"], rh: "D4:1 E4:1 D4:1 C4:1 G4:1 A4:1 G4:1 E4:1 r:8", rf: "2 3 2 1 2 3 2 1", lh: "r:16", rh2: "G4:4 C5:4 r:8", rf2: "5 5" },
        { chords: ["C"], rh: "D4:1 E4:1 [D4 E4 D4]:1 C4:1 G4:1 A4:1 [G4 A4 G4]:1 E4:1 r:8", rf: "2 3 2 3 2 1 2 3 2 3 2 1", lh: "r:16", rh2: "G4:4 C5:4 r:8", rf2: "5 5" },
        { chords: ["C"], rh: "D4:1 Eb4~E4:1 [D4 E4 D4]:1 C4:1 G4:1 Ab4~A4:1 [G4 A4 G4]:1 E4:1 r:8", rf: "2 3 2 3 2 1 2 3 2 3 2 1", lh: "r:16", rh2: "G4:4 C5:4 r:8", rf2: "5 5" },
      ],
    },
  ],
};
