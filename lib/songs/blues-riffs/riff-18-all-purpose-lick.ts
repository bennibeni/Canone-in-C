// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 18: All-Purpose Lick.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r18_all_purpose_lick: Song = {
  slug: "riff-18-all-purpose-lick",
  title: "18 · All-Purpose Lick",
  composer: "Ed Baker",
  credit: "Esempio 18 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "F",
  baseKey: "F",
  swing: true,
  progression: ["F"],
  fullTips: ["Dal libro: È difficile dire da dove venga questo lick, ma lo usano tutti e si sente spesso. Nel libro ne trovi diverse varianti.", "Il lick «buono per tutto»: Do, l'accordo Fa (La♭ → La con l'acciaccatura), Si♭, poi la terzina La♭ – La – La♭ – Do e la discesa Fa/Si♭, Fa/La♭ → La."],
  parts: [
    {
      id: 1,
      title: "Il lick",
      subtitle: "Fa",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Il La♭ (terza bemolle di Fa) torna tre volte: come acciaccatura, nella terzina e nel bicordo finale che scivola su La.", "La sinistra: Fa con Do, Re, Mi♭, Re, crome continue."],
      measures: [
        { chords: ["F"], rh: "r:2 C4:2 Ab4~C4+A4+C5:2 D4+Bb4+D5:2 [C4+Ab4+C5:1 A4:1 Ab4:2 C4:2]:4 Bb3+F4:2 Ab3+F4:2", rf: "1 1/3/5 1/3/5 1/2/5 3 2 1 2/5 2/5", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["F"], rh: "A3+F4:2 F3:2 r:12", rf: "2/5 1", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
      ],
    },
  ],
};
