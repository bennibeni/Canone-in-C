// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 17: Ray Charles–Type Riff.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r17_ray_charles_riff: Song = {
  slug: "riff-17-ray-charles-riff",
  title: "17 · Ray Charles–Type Riff",
  composer: "Ed Baker",
  credit: "Esempio 17 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "Bb",
  baseKey: "Bb",
  swing: true,
  progression: ["Eb", "Bb"],
  fullTips: ["Dal libro: Ray Charles usa molto la scala pentatonica in questo riff, con entrambe le note di passaggio. La linea di basso cromatica si sente nelle prime incisioni di Charles. Il lick funziona sugli accordi di I, IV e V, ma è particolarmente efficace come linea che porta dal IV al I.", "La destra usa la pentatonica di Si♭ con le due note di passaggio (Sol♭ e Re♭); la sinistra scende cromaticamente da Mi♭ a Si♭, come nelle prime incisioni di Ray Charles."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "Mi♭ → Si♭",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Ultimo movimento: la terzina veloce Re♭ – Re – Si♭ e poi Fa, Mi♭ (dita 3-3-2, 1, 3).", "Battuta 2: Re♭ → Re (acciaccatura) e l'accordo di Si♭ tenuto, sopra il Si♭ grave."],
      measures: [
        { chords: ["Eb"], rh: "r:2 F4:2 [Gb4~G4 Bb4 C5]:4 [Db5 D5 Eb5]:4 [Db5 D5 Bb4 F4:3 Eb4:3]:4", rf: "1 2 3 1 3 3 4 3 3 2 1 3", lh: "Eb2:2 Eb2:2 Eb3:2 D3:2 Db3:2 C3:2 B2:2 Bb2:2", lf: "5 5 1 2 3 1 2 3" },
        { chords: ["Bb"], rh: "Db4~D4:2 Bb3+D4+Bb4:14", rf: "2 1/2/5", lh: "Bb1:16", lf: "5" },
      ],
    },
  ],
};
