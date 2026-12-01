// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 14: Ostinato Riff.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r14_ostinato_riff: Song = {
  slug: "riff-14-ostinato-riff",
  title: "14 · Ostinato Riff",
  composer: "Ed Baker",
  credit: "Esempio 14 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "A",
  baseKey: "A",
  swing: true,
  progression: ["A", "D", "A", "A"],
  fullTips: ["Dal libro: Questo uso della terza bemolle è comune, senza scivolata. La linea suona benissimo sia sull'accordo di I sia su quello di IV o di V. Nota come sus4 e sus4/sus2 creano movimento alla fine del primo e del terzo movimento, e nota la disposizione del sus4/sus2.", "Il Do naturale è la terza bemolle di La: qui si suona secco, senza scivolare. Il bicordo Re/Si (sus4/sus2) alla fine del primo e del terzo movimento crea il movimento."],
  parts: [
    {
      id: 1,
      title: "Il riff",
      subtitle: "La – Re – La",
      focus: "Battute 1–4",
      tempo: 84,
      firstMeasure: 1,
      tips: ["La destra non cambia sul Re: lo stesso disegno sta bene su I, IV e V.", "Battuta 4: la chiusa scende veloce Do – Si – La – Fa♯ fino al Do grave, poi Do♯ e La (dita 5-4-3-2-1, 2, 5). Il Do e il Do♯ sono tenuti (legature)."],
      measures: [
        { chords: ["A"], rh: "[E4+C5 A4 D4+B4]:4 [A4 B4 A4]:4 [E4+C5 A4 D4+B4]:4 [A4 B4 A4]:4", rf: "1/5 3 1/4 3 4 3 1/5 3 1/4 3 4 3", lh: "A2+E3:2 A2+E3:2 A2+F#3:2 A2+F#3:2 A2+E3:2 A2+E3:2 A2+F#3:2 A2+F#3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["D"], rh: "[E4+C5 A4 D4+B4]:4 [A4 B4 A4]:4 [E4+C5 A4 D4+B4]:4 [A4 B4 A4]:4", rf: "1/5 3 1/4 3 4 3 1/5 3 1/4 3 4 3", lh: "D2+A2:2 D2+A2:2 D2+B2:2 D2+B2:2 D2+A2:2 D2+A2:2 D2+B2:2 D2+B2:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["A"], rh: "[E4+C5 A4 D4+B4]:4 [A4 B4 A4]:4 [E4+C5 A4 D4+B4]:4 [A4 B4 A4]:4", rf: "1/5 3 1/4 3 4 3 1/5 3 1/4 3 4 3", lh: "A2+E3:2 A2+E3:2 A2+F#3:2 A2+F#3:2 A2+E3:2 A2+E3:2 A2+F#3:2 A2+F#3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["A"], rh: "[C5:3 B4 A4 F#4 C4:9 C#4:9 A4:3]:12 r:4", rf: "5 4 3 2 1 2 5", lh: "A2+E3:2 A2+E3:2 A2+F#3:2 A2+F#3:2 A2+E3:2 A2+E3:2 A2+F#3:2 A2+F#3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
      ],
    },
  ],
};
