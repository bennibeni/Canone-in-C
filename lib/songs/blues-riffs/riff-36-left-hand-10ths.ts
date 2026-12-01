// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 36: Left-Hand 10ths.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r36_left_hand_10ths: Song = {
  slug: "riff-36-left-hand-10ths",
  title: "36 · Left-Hand 10ths",
  composer: "Ed Baker",
  credit: "Esempio 36 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "Dm", "D#\u00b07", "C/E", "F", "Gm", "G#\u00b07", "F/A"],
  fullTips: ["Dal libro: Di nuovo suoni decime con la sinistra, ma questa volta le due note sono suonate insieme: funziona bene a tempi più lenti. La destra suona la pentatonica pura; il terzo movimento della battuta 1 è un riff pentatonico comune. Attento alla diteggiatura.", "La sinistra suona decime piene (es. Do2 + Mi3) a minime, salendo per gradi e cromatismi: Do, Re, Re♯, Mi, Fa, Sol, Sol♯, La.", "La destra è tutta pentatonica; nel terzo movimento della battuta 1 c'è un riff pentatonico classico (Re/La – Mi♭ – Re – Do – La)."],
  parts: [
    {
      id: 1,
      title: "Le decime",
      subtitle: "Do → Fa/La",
      focus: "Battute 1–4",
      tempo: 72,
      firstMeasure: 1,
      tips: ["Se la decima è troppo larga per la tua mano, suonala arpeggiata (prima il basso, subito dopo la nota acuta).", "Il Do alla fine della battuta 1 è legato alla minima della battuta 2: non ribatterlo."],
      measures: [
        { chords: ["C", "Dm"], rh: "r:2 G4:2 [G#4~A4 C5 D5]:4 [D5+A5:1 Eb5:1 D5:1 C5:1 A4:2]:4 D5:2 C5_:2", rf: "1 2 3 4 2/5 3 3 2 1 3 2", lh: "C2+E3:8 D2+F3:8" },
        { chords: ["D#\u00b07", "C/E"], rh: "C5:10 A4:2 C5:2 D5:2", rf: "0 1 2 3", lh: "D#2+F#3:8 E2+G3:8" },
        { chords: ["F", "Gm"], rh: "r:2 G4:2 Eb5~E5+A5:2 Eb5~E5+A5:2 C5:2 C5:2 A4:2 G4:2", rf: "1 3/5 3/5 2 0 1 1", lh: "F2+A3:8 G2+Bb3:8" },
        { chords: ["G#\u00b07", "F/A"], rh: "C5:2 G4:2 A4:2 C5:10", rf: "2 1 2 3", lh: "G#2+B3:8 A2+C4:8" },
      ],
    },
  ],
};
