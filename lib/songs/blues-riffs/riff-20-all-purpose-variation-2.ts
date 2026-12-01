// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 20: All-Purpose Variation #2.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r20_all_purpose_variation_2: Song = {
  slug: "riff-20-all-purpose-variation-2",
  title: "20 · All-Purpose Variation #2",
  composer: "Ed Baker",
  credit: "Esempio 20 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "F",
  baseKey: "F",
  swing: true,
  progression: ["F"],
  fullTips: ["Dal libro: Una variazione dell'esempio precedente: un altro modo in cui Charles usa la scala pentatonica e le sospensioni piene.", "Stesso lick un'ottava più in basso, con la terzina veloce La♭/Do – La – La♭ dentro la terzina di crome."],
  parts: [
    {
      id: 1,
      title: "La variazione",
      subtitle: "Fa",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Ultimo movimento: le prime tre note (La♭/Do, La, La♭) occupano lo spazio di una sola croma della terzina.", "Il pollice va sul Fa grave, poi il bicordo Si♭/Re con 3 e 5."],
      measures: [
        { chords: ["F"], rh: "r:8 [r C4+F4 Bb3+D4]:4 [Ab3+C4 A3 Ab3 F3:3 Bb3+D4:3]:4", rf: "3/5 2/4 2/5 3 2 1 3/5", lh: "F2:2 F2:2 A2:2 A2:2 C3:2 C3:2 D3:2 D3:2", lf: "5 5 3 3 2 2 1 1" },
        { chords: ["F"], rh: "Ab3~A3+C4:2 A3+C4+F4:2 r:4 r:8", rf: "2/3 1/2/5", lh: "F2:2 F2:2 A2:2 A2:2 C3:2 C3:2 D3:2 D3:2", lf: "5 5 3 3 2 2 1 1" },
      ],
    },
  ],
};
