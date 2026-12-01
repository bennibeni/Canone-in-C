// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 34: Crushing And Sliding #2.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r34_crushing_and_sliding_2: Song = {
  slug: "riff-34-crushing-and-sliding-2",
  title: "34 · Crushing And Sliding #2",
  composer: "Ed Baker",
  credit: "Esempio 34 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C7"],
  fullTips: ["Dal libro: Una variazione del riff precedente che usa solo le note della scala blues (1 ♭3 4 ♭5 5 ♭7).", "Stesso gesto dell'esempio 33 sulla scala blues di Do: Fa (acciaccatura) → Sol♭ → Sol sopra il Do tenuto col pollice.", "Alla fine: Sol♭ → Fa e la terzina Do/Fa – Mi♭ – Do, poi Mi♭ – Do – Mi♭."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "Do7",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Usa solo le note della scala blues: Do, Mi♭, Fa, Sol♭, Sol, Si♭."],
      measures: [
        { chords: ["C7"], rh: "[F4~C4+Gb4 C4+G4 C4+G4]:4 [F4~C4+Gb4 C4+G4 C4+G4]:4 [F4~C4+Gb4 C4+G4 C4+G4]:4 [F4~C4+Gb4 C4+G4 C4+G4]:4", rf: "1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2" },
        { chords: ["C7"], rh: "[F4~C4+Gb4 C4+G4 C4+G4]:4 [F4~C4+Gb4 C4+G4 C4+G4]:4 [Gb4~C4+F4 Eb4 C4]:4 [Eb4 C4 Eb4]:4", rf: "1/3 1/3 1/3 1/3 1/3 1/2 1/3 2 1 2 1 2", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2" },
      ],
    },
  ],
};
