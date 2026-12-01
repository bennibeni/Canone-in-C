// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 6: Neighbor Chords.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r06_neighbor_chords: Song = {
  slug: "riff-06-neighbor-chords",
  title: "6 · Neighbor Chords",
  composer: "Ed Baker",
  credit: "Esempio 6 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "G",
  baseKey: "G",
  swing: true,
  progression: ["G7", "G7", "G7", "G7", "C7", "C7", "G7", "G7", "D7", "C7", "G7", "D7"],
  fullTips: ["Dal libro: Un altro modo comune di creare movimento nell'accompagnamento è arrivare agli accordi da un semitono sopra e da un semitono sotto. Anche gli accordi sospesi funzionano bene, perché aggiungono movimento.", "Accordi vicini: per dare movimento all'accompagnamento si arriva all'accordo da un semitono sopra o da un semitono sotto, sull'ultima croma della battuta. Funzionano bene anche gli accordi sospesi.", "Sol7 è suonato Fa – Si – Re; Do7 è Si♭ – Mi – Sol; Re7 è Do – Fa♯ – La. Gli accordi di passaggio (Sol♭ – Do – Mi♭, Mi – La♯ – Do♯, Re♭ – Sol – Si♭…) durano una croma e sono legati all'accordo che segue."],
  parts: [
    {
      id: 1,
      title: "Il giro in Sol",
      subtitle: "Blues di 12 battute",
      focus: "Battute 1–12",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Ogni battuta: accordo tenuto per tre movimenti, poi due crome sull'ultimo movimento: l'accordo vicino e l'accordo d'arrivo (spesso con un'acciaccatura, dito 2 o 3).", "La sinistra: basso e quinta / basso e sesta, crome continue (Sol – Re/Mi, Do – Sol/La, Re – La/Si)."],
      measures: [
        { chords: ["G7"], rh: "Bb4~F4+B4+D5:12 Gb4+C5+Eb5:2 Bb4~F4_+B4_+D5_:2", rf: "1/2/4 1/3/5 1/2/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G7"], rh: "F4+B4+D5:12 E4+A#4+C#5:2 F4_+B4_+D5_:2", rf: "1/2/4 1/2/4 1/2/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G7"], rh: "F4+B4+D5:12 G4+C5+E5:2 Db5~A4_+D5_+F5_:2", rf: "1/2/4 1/3/5 1/3/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G7"], rh: "A4+D5+F5:12 A4+D#5+F#5:2 Bb4_+E5_+G5_:2", rf: "1/3/5 1/3/5 1/3/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C7"], rh: "Bb4+E5+G5:12 C5+F5+A5:2 Eb5~Bb4_+E5_+G5_:2", rf: "1/3/5 1/3/5 1/2/4", lh: "C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2 C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C7"], rh: "Bb4+E5+G5:12 Gb4+C5+Eb5:2 Bb4~F4_+B4_+D5_:2", rf: "1/2/4 1/3/5 1/2/4", lh: "C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2 C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G7"], rh: "F4+B4+D5:12 E4+A#4+C#5:2 F4_+B4_+D5_:2", rf: "1/2/4 1/2/4 1/2/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G7"], rh: "F4+B4+D5:12 Db5+G5+Bb5:2 C5_+F#5_+A5_:2", rf: "1/2/4 1/3/5 1/2/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["D7"], rh: "C5+F#5+A5:12 B4+F5+Ab5:2 Eb5~Bb4_+E5_+G5_:2", rf: "1/2/4 1/3/5 1/2/4", lh: "D2+A2:2 D2+A2:2 D2+B2:2 D2+B2:2 D2+A2:2 D2+A2:2 D2+B2:2 D2+B2:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C7"], rh: "Bb4+E5+G5:12 E4+A#4+C#5:2 F4_+B4_+D5_:2", rf: "1/2/4 1/2/4 1/2/4", lh: "C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2 C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G7"], rh: "F4+B4+D5:12 G4+C5+E5:2 Bb4~F4_+B4_+D5_:2", rf: "1/2/4 1/3/5 1/2/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G7", "D7"], rh: "F4+B4+D5:8 F#4+A4+C5+D5:8", rf: "1/2/4 1/2/3/4", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 D2+A2:2 D2+A2:2 D2+B2:2 D2+B2:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
      ],
    },
  ],
};
