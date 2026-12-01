// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 27: Tag #1.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r27_tag_1: Song = {
  slug: "riff-27-tag-1",
  title: "27 · Tag #1",
  composer: "Ed Baker",
  credit: "Esempio 27 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "C7", "C\u00b07", "Fm/C", "C"],
  fullTips: ["Dal libro: È una nuova disposizione dell'esempio 24. Ora hai seste parallele che scendono, e il movimento della destra è l'inverso di quello dell'esempio 24, con la nota più bassa sempre un Do.", "Il Do acuto resta tenuto (voce superiore) mentre sotto le terzine scendono Sol – Sol♭ – Fa sopra il Do fisso.", "La sinistra tiene il Do grave e scende cromaticamente Si♭ – La – La♭ fino all'accordo finale."],
  parts: [
    {
      id: 1,
      title: "Il tag",
      subtitle: "Do",
      focus: "Battute 1–2",
      tempo: 72,
      firstMeasure: 1,
      tips: ["È l'esempio 24 rovesciato: qui la nota fissa è quella bassa (Do) e le seste scendono.", "Finale: Mi♭ → Mi (acciaccatura) dentro l'accordo di Do."],
      measures: [
        { chords: ["C", "C7", "C\u00b07", "Fm/C"], rh: "r:4 [F#4~G4 C4 G4]:4 [Gb4 C4 Gb4]:4 [F4 C4 F4]:4", rf: "3 1 3 2 1 2 2 1 2", lh: "r:4 Bb3:2 Bb3:2 A3:2 A3:2 Ab3:2 Ab3:2", rh2: "r:4 C5:12", rf2: "5", lh2: "C3:16" },
        { chords: ["C"], rh: "Eb4~C4+E4+C5:16", rf: "1/2/5", lh: "C3+G3:16" },
      ],
    },
  ],
};
