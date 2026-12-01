// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 11: Jimmy Yancey–Type Boogie.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r11_jimmy_yancey_boogie: Song = {
  slug: "riff-11-jimmy-yancey-boogie",
  title: "11 · Jimmy Yancey–Type Boogie",
  composer: "Ed Baker",
  credit: "Esempio 11 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "C", "C", "C", "F", "F", "C", "C", "G", "G", "C", "C"],
  fullTips: ["Dal libro: È il boogie-woogie delle origini che suonava Jimmy Yancey. Usa molto la terza e la quinta bemolle che scivolano, come terze parallele, verso la terza e la quinta. Per costruire un assolo parti da un riff semplice e ripetilo, arricchendolo man mano. È la stessa sinistra che Professor Longhair usò per il suo successo «Tipitina».", "Un blues di 12 battute: la destra ripete lo stesso riff (Do/Mi, Re/Fa, Mi♭/Sol♭ → Mi/Sol) anche sul Fa, e lo sposta in su sul Sol. La sinistra è il basso di «Tipitina»."],
  parts: [
    {
      id: 1,
      title: "Il giro",
      subtitle: "Do – Fa – Do – Sol – Do",
      focus: "Battute 1–12",
      tempo: 88,
      firstMeasure: 1,
      tips: ["Il riff parte in levare, dopo una pausa di croma: conta «e-uno» e lascia la pausa all'ultimo movimento.", "Battute 11–12: la chiusa, con la terzina Do – Sol e l'accordo finale tenuto."],
      measures: [
        { chords: ["C"], rh: "r:2 C4+E4:2 D4+F4:4 Eb4+Gb4:2 E4+G4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "r:2 C4+E4:2 D4+F4:4 Eb4+Gb4:2 E4+G4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "r:2 C4+E4:2 D4+F4:4 Eb4+Gb4:2 E4+G4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "r:2 C4+E4:2 D4+F4:4 Eb4+Gb4:2 E4+G4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["F"], rh: "r:2 C4+E4:2 D4+F4:4 Eb4+Gb4:2 E4+G4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "F2:4 F3:2 A2:2 C3:4 A2:2 C3:2", lf: "5 1 4 2 4 2" },
        { chords: ["F"], rh: "r:2 C4+E4:2 D4+F4:4 Eb4+Gb4:2 E4+G4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "F2:4 F3:2 A2:2 C3:4 A2:2 C3:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "r:2 C4+E4:2 D4+F4:4 Eb4+Gb4:2 E4+G4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "r:2 C4+E4:2 D4+F4:4 Eb4+Gb4:2 E4+G4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["G"], rh: "r:2 E4+G4:2 F4+A4:4 Gb4+Bb4:2 G4+B4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "G2:4 G3:2 B2:2 D3:4 B2:2 D3:2", lf: "5 1 4 2 4 2" },
        { chords: ["G"], rh: "r:2 E4+G4:2 F4+A4:4 Gb4+Bb4:2 G4+B4:2 r:4", rf: "1/3 2/4 2/4 2/4", lh: "G2:4 G3:2 B2:2 D3:4 B2:2 D3:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "E4+G4+C5:2 C4:2 [r C4 G4]:4 D4+F4:4 G4:4", rf: "2/3/5 1 1 3 1/2 3", lh: "C2:4 C3:2 E2:2 G2:4 E2:2 G2:2", lf: "5 1 4 2 4 2" },
        { chords: ["C"], rh: "[E4+G4+C5 G4 E4]:4 D4:2 C4+E4+G4+C5:10", rf: "2/3/5 3 2 1 1/2/3/5", lh: "C2:4 C3:4 C2:8", lf: "5 1 5" },
      ],
    },
  ],
};
