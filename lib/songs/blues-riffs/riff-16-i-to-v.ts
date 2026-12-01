// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 16: I To V.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r16_i_to_v: Song = {
  slug: "riff-16-i-to-v",
  title: "16 · I To V",
  composer: "Ed Baker",
  credit: "Esempio 16 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "F",
  baseKey: "F",
  swing: true,
  progression: ["F", "C7sus4", "F"],
  fullTips: ["Dal libro: Un riff funky di New Orleans che funziona bene alla fine di una struttura di 8 o 12 battute, andando dall'accordo di I a quello di V. Nota il movimento della linea di basso.", "Riff funky di New Orleans per chiudere un giro andando dal I al V. Ascolta la linea di basso della sinistra: Fa – La – Si♭ – Do – Do grave, e nella seconda battuta la destra sale La – La♯ – Si – Do."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "Fa – Si♭ – Fa/Do – Do7sus4 – Fa",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Terzo movimento: Do acuto e la terzina veloce La♭ – Sol – Fa fino al Do (dita 5, 3-3-2, 1).", "Battuta 2: La♯ e Si sono acciaccature che scivolano sul Do, ribattuto e tenuto."],
      measures: [
        { chords: ["F", "Bb", "F/C", "C7sus4"], rh: "r:2 C4+C5:2 [Ab4+C5 A4+C5 Bb4+D5]:4 [C5:3 Ab4 G4 F4 C4:3]:4 [Bb3+F4 G3 Ab3]:4", rf: "1/5 3/5 3/5 3/5 5 3 3 2 1 2/5 1 2", lh: "F2:4 A3:2 Bb2:2 C3:4 C2:4", lf: "5 1 3 1 5" },
        { chords: ["F"], rh: "A3:2 A#3,B3~C4:2 C4:2 C4:2 C4:8", rf: "1 3 3 3 3", lh: "F2:4 C3:4 C2:8", lf: "3 1 5" },
      ],
    },
  ],
};
