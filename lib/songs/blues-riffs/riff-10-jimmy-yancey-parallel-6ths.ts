// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 10: Jimmy Yancey–Type Parallel 6ths.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r10_jimmy_yancey_parallel_6ths: Song = {
  slug: "riff-10-jimmy-yancey-parallel-6ths",
  title: "10 · Jimmy Yancey–Type Parallel 6ths",
  composer: "Ed Baker",
  credit: "Esempio 10 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C"],
  fullTips: ["Dal libro: Una variazione della figura precedente: rivoltando le terze parallele si ottengono seste parallele. La quarta collega la quinta e la terza.", "Le stesse note alterate dell'esempio 9 ma in seste: Sol♭/Mi♭ → Sol/Mi, con il pollice in basso e il 4 o il 5 in alto."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "Do",
      focus: "Battute 1–4",
      tempo: 84,
      firstMeasure: 1,
      tips: ["Battuta 2: dopo le seste la destra scende Fa – Mi♭, l'acciaccatura Mi♭ → Mi (dito 3) e Do – Sol – Do."],
      measures: [
        { chords: ["C"], rh: "r:2 Gb4+Eb5:2 G4+E5:2 C5:2 Gb4+Eb5:2 G4_+E5_:6", rf: "1/4 1/5 3 1/4 1/5", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "G4+E5:2 Gb4+Eb5:2 F4:2 Eb4:2 Eb4~E4:2 C4:2 G3:2 C4:2", rf: "1/5 1/4 1 3 3 2 1 2", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "r:2 Gb4+Eb5:2 G4+E5:2 C5:2 Gb4+Eb5:2 G4_+E5_:6", rf: "1/4 1/5 3 1/4 1/5", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "G4+E5:2 Gb4+Eb5:2 F4:2 Eb4:2 Eb4~E4:2 C4:2 G3:2 C4:2", rf: "1/5 1/4 1 3 3 2 1 2", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
      ],
    },
  ],
};
