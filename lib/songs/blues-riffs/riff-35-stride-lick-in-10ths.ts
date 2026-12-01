// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 35: Stride Lick In 10ths.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r35_stride_lick_in_10ths: Song = {
  slug: "riff-35-stride-lick-in-10ths",
  title: "35 · Stride Lick In 10ths",
  composer: "Ed Baker",
  credit: "Esempio 35 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "F", "C"],
  fullTips: ["Dal libro: In questo esempio la sinistra suona decime in stile stride. La destra sale cromaticamente verso l'accordo di IV e passa alla scala pentatonica di Fa sopra il IV. Puoi aprire il tuo assolo cambiando scala quando cambiano gli accordi.", "La sinistra suona lo stride: basso sul primo e terzo movimento, decima (Mi3, La3) sul secondo e quarto.", "La destra sale cromaticamente con ottave riempite (Sol–Mi–Sol, La–Fa–La, Si♭–Sol–Si♭, Si–Sol♯–Si) fino al Fa, poi passa alla pentatonica di Fa."],
  parts: [
    {
      id: 1,
      title: "Il lick",
      subtitle: "Do → Fa → Do",
      focus: "Battute 1–4",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Battuta 3: sul Fa la destra usa la pentatonica di Fa con La♭ → La (la terza bemolle che sale).", "Fine: Do7 (Si♭–Mi–Sol) tenuto sopra lo stride."],
      measures: [
        { chords: ["C"], rh: "r:2 G4:2 [Eb5+G5 E5+G5 F5+A5]:4 [Eb5+G5:1 E5+G5:1 C5:2 G4:2]:4 D5+F5:2 C5+E5:2", rf: "1 3/5 3/5 3/5 3/5 3/0 2 1 3/5 2/4", lh: "C2:4 E3:4 G2:4 E3:4" },
        { chords: ["C"], rh: "r:2 G4:2 Eb5~G4+E5+G5:2 A4+F5+A5:2 Bb4+G5+Bb5:4 B4+G#5+B5:2 C5_+A5_+C6_:2", rf: "1 1/3/0 1/3/0 1/3/5 1/3/5 1/3/5", lh: "C2:4 E3:4 G2:4 E3:4" },
        { chords: ["F"], rh: "C5+A5+C6:2 C5:2 Bb5+D6:2 Ab5+C6:2 A5+C6:2 C5:2 Eb5+A5:2 Bb4_+E5_+G5_:2", rf: "1/3/5 1 3/5 3/5 3/5 1 2/5 1/2/4", lh: "F2:4 A3:4 C3:4 A3:4" },
        { chords: ["C"], rh: "Bb4+E5+G5:16", rf: "1/2/4", lh: "C2:4 E3:4 G2:4 E3:4" },
      ],
    },
  ],
};
