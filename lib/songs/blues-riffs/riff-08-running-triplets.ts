// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 8: Running Triplets.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r08_running_triplets: Song = {
  slug: "riff-08-running-triplets",
  title: "8 · Running Triplets",
  composer: "Ed Baker",
  credit: "Esempio 8 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "G",
  baseKey: "G",
  swing: true,
  progression: ["G", "G", "C", "C", "D", "D", "G", "G"],
  fullTips: ["Dal libro: È una variazione del n. 7: ti fa suonare due frasi diverse nella destra contemporaneamente. Invece di ancorare la mano con un dito che tiene la semiminima, devi far scivolare la nota inferiore ripetendo quella superiore.", "Terzine continue: la nota acuta del bicordo si ripete, quella bassa scivola (Si♭ → Si, Re♭ → Re), e la nota grave (Sol, Do, Re) fa da perno."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "Sol – Do – Re",
      focus: "Battute 1–8",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Nessun dito tiene una nota: la mano si muove con le terzine. Il pollice va sulla nota grave, il 2 (o il 3) sulla nota che scivola.", "Con lo swing acceso le terzine restano terzine: sono già scritte così."],
      measures: [
        { chords: ["G"], rh: "[Bb3+D4 B3+D4 G3]:4 [C4+E4 G3 C4+E4]:4 [Db4+F4 D4+F4 G3]:4 [C4+E4 G3 C4+E4]:4", rf: "2/3 2/3 1 2/4 1 2/4 3/5 3/5 1 2/4 1 2/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G"], rh: "[Bb3+D4 B3+D4 G3]:4 [C4+E4 G3 C4+E4]:4 [Db4+F4 D4+F4 G3]:4 [C4+E4 G3 C4+E4]:4", rf: "2/3 2/3 1 2/4 1 2/4 3/5 3/5 1 2/4 1 2/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C"], rh: "[Eb4+G4 E4+G4 C4]:4 [F4+A4 C4 F4+A4]:4 [Gb4+Bb4 G4+Bb4 C4]:4 [F4+A4 C4 F4+A4]:4", rf: "2/3 2/3 1 2/4 1 2/4 3/5 3/5 1 2/4 1 2/4", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C"], rh: "[Eb4+G4 E4+G4 C4]:4 [F4+A4 C4 F4+A4]:4 [Gb4+Bb4 G4+Bb4 C4]:4 [F4+A4 C4 F4+A4]:4", rf: "2/3 2/3 1 2/4 1 2/4 3/5 3/5 1 2/4 1 2/4", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["D"], rh: "[F4+A4 F#4+A4 D4]:4 [G4+B4 D4 G4+B4]:4 [Ab4+C5 A4+C5 D4]:4 [G4+B4 D4 G4+B4]:4", rf: "2/5 3/5 1 3/5 1 3/5 3/5 3/5 1 3/5 1 3/5", lh: "D3+A3:2 D3+A3:2 D3+B3:2 D3+B3:2 D3+A3:2 D3+A3:2 D3+B3:2 D3+B3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["D"], rh: "[F4+A4 F#4+A4 D4]:4 [G4+B4 D4 G4+B4]:4 [Ab4+C5 A4+C5 D4]:4 [G4+B4 D4 G4+B4]:4", rf: "2/5 3/5 1 3/5 1 3/5 3/5 3/5 1 3/5 1 3/5", lh: "D3+A3:2 D3+A3:2 D3+B3:2 D3+B3:2 D3+A3:2 D3+A3:2 D3+B3:2 D3+B3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G"], rh: "[Bb3+D4 B3+D4 G3]:4 [C4+E4 G3 C4+E4]:4 [Db4+F4 D4+F4 G3]:4 [C4+E4 G3 C4+E4]:4", rf: "2/3 2/3 1 2/4 1 2/4 3/5 3/5 1 2/4 1 2/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G"], rh: "[Bb3+D4 B3+D4 G3]:4 [C4+E4 G3 C4+E4]:4 [Db4+F4 D4+F4 G3]:4 [C4+E4 G3 C4+E4]:4", rf: "2/3 2/3 1 2/4 1 2/4 3/5 3/5 1 2/4 1 2/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
      ],
    },
  ],
};
