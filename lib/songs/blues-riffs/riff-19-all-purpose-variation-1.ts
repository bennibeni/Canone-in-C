// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 19: All-Purpose Variation #1.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r19_all_purpose_variation_1: Song = {
  slug: "riff-19-all-purpose-variation-1",
  title: "19 · All-Purpose Variation #1",
  composer: "Ed Baker",
  credit: "Esempio 19 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "F",
  baseKey: "F",
  swing: true,
  progression: ["F"],
  fullTips: ["Dal libro: Una variazione del lick precedente che si sente anche da Ray Charles. Nota come la linea di basso armonizza con la quinta bemolle e la quarta.", "La destra parte sul terzo movimento con le seste Fa/Do → Re/Si♭, poi la terzina veloce La–Fa–Sol–Fa e la discesa per bicordi verso l'accordo di Fa."],
  parts: [
    {
      id: 1,
      title: "La variazione",
      subtitle: "Fa",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Il basso sale Fa–La–Do–Re e alla fine della prima battuta scende a Re♭: è la «quinta bemolle» di cui parla il libro.", "Battuta 2: La♭ → La (acciaccatura) e l'accordo di Fa in rivolto."],
      measures: [
        { chords: ["F"], rh: "r:4 [r C5+F5 Bb4+D5]:4 [A4+C5:3 F4 G4 F4 C4:3]:4 B3+F4:2 Bb3+F4:2", rf: "3/5 2/4 3/5 2 3 2 1 2/5 2/5", lh: "F2:2 F2:2 A2:2 A2:2 C3:2 C3:2 D3:2 Db3:2", lf: "5 5 3 3 2 2 1 2" },
        { chords: ["F"], rh: "Ab3~A3+C4:2 A3+C4+F4:2 r:4 r:8", rf: "1/2 2/3/5", lh: "F2:2 F2:2 A2:2 A2:2 C3:2 C3:2 D3:2 D3:2", lf: "5 5 3 3 2 2 1 1" },
      ],
    },
  ],
};
