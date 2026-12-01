// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 23: Turnaround #2.
// Trascritto dal libro per uso personale. Note legate tra battute diverse: ribattute.
import type { Song } from "../../score";

export const r23_turnaround_2: Song = {
  slug: "riff-23-turnaround-2",
  title: "23 · Turnaround #2",
  composer: "Ed Baker",
  credit: "Esempio 23 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "C7/E", "F", "F#\u00b0", "G9"],
  fullTips: ["Dal libro: Una variazione del turnaround precedente. Willie Tee preferisce questa versione, che ha un sapore più New Orleans.", "Versione New Orleans del turnaround precedente: bicordi nel registro medio e basso in crome Do–Mi–Fa–Fa♯ fino al Sol.", "Nel libro il Sol9 è legato oltre la stanghetta; qui viene ribattuto all'inizio della seconda battuta."],
  parts: [
    {
      id: 1,
      title: "Il turnaround",
      subtitle: "Do → Sol9",
      focus: "Battute 1–2",
      tempo: 72,
      firstMeasure: 1,
      tips: ["Terzo movimento: La♭ → La (acciaccatura col 3) sopra il Fa.", "Battuta 2: le ottave di Sol arrivano in anticipo, sull'ultima croma della terzina."],
      measures: [
        { chords: ["C", "C7/E", "F", "F#\u00b0"], rh: "G3+C4:4 G3+Bb3:4 Ab3~F3+A3:4 F#3+A3+C4:2 F3+G3+A3+D4:2", rf: "2/5 2/4 1/3 2/3/5 1/2/3/5", lh: "C2:2 C2:2 E2:2 E2:2 F2:2 F2:2 F#2:2 F2:2" },
        { chords: ["G9", "G9", "G9", "G9"], rh: "[F3+G3+A3+D4:1 G3+G4:2]:4 G3+G4:2 G3+G4:10", rf: "1/2/3/5 1/5 1/5 1/5", lh: "G2:2 G2:2 G2:2 G2:10" },
      ],
    },
  ],
};
