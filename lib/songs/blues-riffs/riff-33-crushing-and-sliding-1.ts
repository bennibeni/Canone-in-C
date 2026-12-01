// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 33: Crushing And Sliding #1.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r33_crushing_and_sliding_1: Song = {
  slug: "riff-33-crushing-and-sliding-1",
  title: "33 · Crushing And Sliding #1",
  composer: "Ed Baker",
  credit: "Esempio 33 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "G",
  baseKey: "G",
  swing: true,
  progression: ["G7"],
  fullTips: ["Dal libro: Questo riff blues molto comune è costruito intorno alla quinta bemolle. La nota in alto è la settima, che contribuisce all'intensità del suono. Usa acciaccature («crush») e scivolate.", "Su ogni movimento: Do (acciaccatura, pollice) → Re♭ → Re sotto il Fa naturale. Il Re♭ è la quinta bemolle, il Fa la settima di Sol7.", "Il pollice «schiaccia» il Do e le dita 2 e 3 scivolano da Re♭ a Re, mentre il 5 tiene il Fa."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "Sol7",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Battuta 2: dopo il primo movimento il Re♭ scivola sul Re e sul Do, poi Si♭ → Si, il Sol col pollice e la terzina Si♭ – Si – Do sotto il Fa."],
      measures: [
        { chords: ["G7"], rh: "[C5~Db5+F5 D5+F5 D5+F5]:4 [C5~Db5+F5 D5+F5 D5+F5]:4 [C5~Db5+F5 D5+F5 D5+F5]:4 [C5~Db5+F5 D5+F5 D5+F5]:4", rf: "2/5 3/5 3/5 2/5 3/5 3/5 2/5 3/5 3/5 2/5 3/5 3/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2" },
        { chords: ["G7"], rh: "[C5~Db5+F5 D5+F5 D5+F5]:4 Db5~D5+F5:2 Db5~C5+F5:2 Bb4~B4+F5:2 G4:2 [Bb4+F5 B4+F5 C5+F5]:4", rf: "2/5 3/5 3/5 3/5 2/5 2/5 1 2/5 2/5 2/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2" },
      ],
    },
  ],
};
