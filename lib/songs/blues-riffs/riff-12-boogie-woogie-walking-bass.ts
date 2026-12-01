// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 12: Boogie-Woogie Walking Bass.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r12_boogie_woogie_walking_bass: Song = {
  slug: "riff-12-boogie-woogie-walking-bass",
  title: "12 · Boogie-Woogie Walking Bass",
  composer: "Ed Baker",
  credit: "Esempio 12 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C"],
  fullTips: ["Dal libro: Un'altra variazione è suonare l'ottava: è il tipo di riff che Dr. John suona sull'accordo di I grado. Conta in sedicesimi dritti.", "La destra ripete un gruppo di tre semicrome (Mi♭ → Mi, Sol) dentro battute di quattro: il disegno si sposta rispetto al movimento e crea una poliritmia tre-contro-quattro. Il Sol acuto resta tenuto (dito 5) mentre il 3 scivola da Mi♭ a Mi.", "Qui le semicrome sono dritte: niente swing."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "Do",
      focus: "Battute 1–2",
      tempo: 76,
      firstMeasure: 1,
      tips: ["La sinistra scende in ottave: Do, Si♭, La, Sol.", "Conta i sedicesimi «1-e-e-a» e senti come il Sol grave della destra cade ogni volta in un punto diverso del movimento."],
      measures: [
        { chords: ["C"], rh: "Eb5:1 E5:1 G4:1 Eb5:1 E5:1 G4:1 Eb5:1 E5:1 G4:1 Eb5:1 E5:1 G4:1 Eb5:1 E5:1 G4:1 Eb5:1", rf: "3 3 1 3 3 1 3 3 1 3 3 1 3 3 1 3", lh: "C2:2 C3:2 Bb1:2 Bb2:2 A1:2 A2:2 G1:2 G2:2", lf: "5 1 5 1 5 1 5 1", rh2: "G5:2 r:1 G5:2 r:1 G5:2 r:1 G5:2 r:1 G5:2 r:1 G5:1", rf2: "5 5 5 5 5 5 " },
        { chords: ["C"], rh: "E5:1 G4:1 Eb5:1 E5:1 G4:1 Eb5:1 E5:1 G4:1 Eb5:1 E5:1 G4:1 Eb5:1 E5:1 G4:1 Eb5:1 E5:1", rf: "3 1 3 3 1 3 3 1 3 3 1 3 3 1 3 3", lh: "C2:2 C3:2 Bb1:2 Bb2:2 A1:2 A2:2 G1:2 G2:2", lf: "5 1 5 1 5 1 5 1", rh2: "G5:1 r:1 G5:2 r:1 G5:2 r:1 G5:2 r:1 G5:2 r:1 G5:2", rf2: "5 5 5 5 5 5 " },
      ],
    },
  ],
};
