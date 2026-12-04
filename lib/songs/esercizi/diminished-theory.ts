// «Diminished Theory»: dominanti 7♭9 a distanza di terza minore (Fig. 25) e II – V – I con la scala diminuita,
// dagli esempi forniti da Ben. La sinistra e le diteggiature sono proposte.
import type { Song } from "../../score";

export const teoriaDiminuita: Song = {
  slug: "diminished-theory",
  title: "Diminished Theory",
  composer: "Esercizio",
  credit: "Melodie dagli esempi forniti (Fig. 25); la sinistra e le diteggiature sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["G7b9", "Cmaj7", "Bb7b9", "Ebmaj7", "Db7b9", "Gbmaj7", "E7b9", "Amaj7"],
  fullTips: [
    "Un accordo diminuito (terze minori sovrapposte) è simmetrico: si ripete uguale ogni tre semitoni, quindi esistono solo tre accordi diminuiti diversi.",
    "Lo stesso diminuito Si – Re – Fa – La♭ è il 7♭9 senza fondamentale di Sol7, Si♭7, Re♭7 e Mi7: con un solo accordo (o una sola scala diminuita) si suonano quattro dominanti.",
    "La scala diminuita semitono-tono su una dominante contiene ♭9, ♯9, terza, ♯11, quinta, 13 e settima.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Quattro dominanti ♭9 a distanza di terza minore",
      subtitle: "Sol7 – Si♭7 – Re♭7 – Mi7, ognuno risolto sul suo ∆",
      focus: "Battute 1–8",
      tempo: 100,
      firstMeasure: 1,
      swing: true,
      tips: ["Su un accordo 7♭9 le note 3 – 5 – 7 – ♭9 formano un accordo diminuito: su Sol7♭9 è Si – Re – Fa – La♭.", "L'accordo diminuito si ripete ogni terza minore: per questo la stessa idea funziona su Sol7, Si♭7, Re♭7 e Mi7, le quattro dominanti del ciclo.", "Ascolta le ♭9 nella melodia: La♭ su Sol7, Si (Do♭) su Si♭7, Re su Re♭7, Fa su Mi7, ognuna che scende di semitono.", "Ogni dominante risolve sul suo accordo maggiore: Do∆, Mi♭∆, Sol♭∆, La∆."],
      measures: [
        { chords: ["G7b9"], rh: "r:2 B3:2 C#4:2 D4:2 F4:2 Ab4:2 G4:2 F4:2", rf: "1 2 3 4 5 4 3", lh: "G2+F3:16", lf: "5/1" },
        { chords: ["Cmaj7"], rh: "E4:4 G4:2 C4_:2 C4:4 r:4", rf: "2 4 1 1", lh: "C3+B3:16", lf: "5/1" },
        { chords: ["Bb7b9"], rh: "D4:2 E4:2 F4:2 Ab4_:2 Ab4:2 B4:2 Bb4:2 Ab4:2", rf: "1 2 3 4 4 5 4 3", lh: "Bb2+Ab3:16", lf: "5/1" },
        { chords: ["Ebmaj7"], rh: "G4:12 r:4", rf: "2", lh: "Eb3+D4:12 r:4", lf: "5/1" },
        { chords: ["Db7b9"], rh: "r:2 D5:2 [G4 Ab4 Bb4]:4 B4:2 Bb4:2 F4:2 G4:2", rf: "5 1 2 3 4 3 1 2", lh: "Db3+B3:16", lf: "5/1" },
        { chords: ["Gbmaj7"], rh: "Ab4:2 Ab4:2 F4:2 Db4_:2 Db4:4 r:2 C4:2", rf: "3 3 2 1 1 2", lh: "Gb2+F3:16", lf: "5/1" },
        { chords: ["E7b9"], rh: "B3:2 D4:2 F4:2 G#4_:2 G#4:2 G4:2 F4:2 E4_:2", rf: "1 2 3 4 4 3 2 1", lh: "E2+D3:16", lf: "5/1" },
        { chords: ["Amaj7"], rh: "E4:12 r:4", rf: "1", lh: "A2+G#3:12 r:4", lf: "5/1" },
      ],
    },
    {
      id: 2,
      title: "2 · II – V – I con la scala diminuita",
      subtitle: "Re m7 – Sol7 – Do∆",
      focus: "Battute 9–12",
      tempo: 100,
      firstMeasure: 9,
      swing: true,
      tips: ["Su Sol7 la linea sale Si – Do♯ – Re – Mi – Fa – Sol – La♭ – La♯: è la scala diminuita semitono-tono (Sol – La♭ – La♯ – Si – Do♯ – Re – Mi – Fa) suonata a partire dal Si.", "Contiene ♭9 (La♭), ♯9 (La♯), ♯11 (Do♯) e 13 (Mi): tutte le tensioni tipiche di un accordo di dominante.", "Il La♯ sale di semitono al Si, la settima di Do∆."],
      measures: [
        { chords: ["Dm7"], rh: "F4:2 F4:2 E4:4 D4:4 C4:4", rf: "4 4 3 2 1", lh: "D2+C3:16", lf: "5/1" },
        { chords: ["G7"], rh: "B3:2 C#4:2 D4:2 E4:2 F4:2 G4:2 Ab4:2 A#4:2", rf: "1 2 3 1 2 3 4 5", lh: "G2+F3:16", lf: "5/1" },
        { chords: ["Cmaj7"], rh: "B4:16", rf: "5", lh: "C3+B3:16", lf: "5/1" },
        { chords: ["Cmaj7"], rh: "r:16", rf: "", lh: "r:16", lf: "" },
      ],
    },
  ],
};
