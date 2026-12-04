// «Upper structures»: triadi di struttura superiore su quattro dominanti (Re7, Sol7, Do7, Fa7),
// dall'esempio fornito da Ben. Diteggiature della destra proposte.
import type { Song } from "../../score";

export const upperStructures: Song = {
  slug: "upper-structures",
  title: "Upper structures",
  composer: "Esercizio",
  credit: "Dall'esempio fornito; le diteggiature della destra sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["D7", "G7", "C7", "F7"],
  fullTips: [
    "Una «upper structure» è una triade suonata dalla destra sopra terza e settima di un accordo di dominante nella sinistra: la triade aggiunge le tensioni.",
    "II maggiore → 9, ♯11, 13 (suono lidio dominante); ♭III minore → ♯9, ♭5, 7; ♭VI maggiore → ♭13, 1, ♯9 (suono alterato).",
    "La sinistra tiene sempre il tritono terza–settima, legato per due battute: ascolta come la stessa base cambia colore con ogni triade.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Re7: triade di Mi maggiore (II)",
      subtitle: "Mi – Sol♯ – Si sopra Fa♯ – Do",
      focus: "Battute 1–2",
      tempo: 100,
      firstMeasure: 1,
      swing: true,
      tips: ["Upper structure II: sopra Re7 la destra suona la triade maggiore costruita sul secondo grado, Mi maggiore (Mi – Sol♯ – Si).", "Rispetto a Re le note sono 9 (Mi), ♯11 (Sol♯) e 13 (Si): l'accordo diventa Re13(♯11).", "La sinistra tiene solo terza e settima (Fa♯ – Do): bastano per definire l'accordo di dominante."],
      measures: [
        { chords: ["D7"], rh: "E4:2 G#4:2 B4:2 G#4:2 B4:2 E5:2 B4:2 E5:2", rf: "1 2 3 2 3 5 1 2", lh: "F#3_+C4_:16", lf: "5/1" },
        { chords: ["D7"], rh: "G#5:2 E5:2 B4:2 G#4_:2 G#4:2 G#4:2 r:4", rf: "3 2 1 2 2 2", lh: "F#3+C4:16", lf: "5/1" },
      ],
    },
    {
      id: 2,
      title: "2 · Sol7: triade di La maggiore (II)",
      subtitle: "La – Do♯ – Mi sopra Fa – Si",
      focus: "Battute 3–4",
      tempo: 100,
      firstMeasure: 3,
      swing: true,
      tips: ["Stessa struttura un tono sopra Sol: La maggiore (La – Do♯ – Mi) = 9, ♯11, 13 di Sol7.", "Sono le note del lidio dominante di Sol (vedi «Modes Part 2», parte 12)."],
      measures: [
        { chords: ["G7"], rh: "A4:2 E4:2 A4:2 C#5:2 E5:2 C#5:2 E5:2 A5:2", rf: "2 1 2 3 4 2 3 5", lh: "F3_+B3_:16", lf: "5/1" },
        { chords: ["G7"], rh: "E5:2 C#5:4 A4_:2 A4:4 r:4", rf: "3 2 1 1", lh: "F3+B3:16", lf: "5/1" },
      ],
    },
    {
      id: 3,
      title: "3 · Do7: triade di Mi♭ minore (♭III)",
      subtitle: "Mi♭ – Sol♭ – Si♭ sopra Mi – Si♭",
      focus: "Battute 5–6",
      tempo: 100,
      firstMeasure: 5,
      swing: true,
      tips: ["Upper structure ♭III minore: sopra Do7 la triade di Mi♭ minore (Mi♭ – Sol♭ – Si♭).", "Rispetto a Do: ♯9 (Mi♭), ♭5/♯11 (Sol♭) e settima (Si♭) – il suono dell'accordo alterato Do7(♯9 ♭5)."],
      measures: [
        { chords: ["C7"], rh: "Gb5:2 Eb5:2 Bb4:2 Eb5:2 Bb4:2 Gb4:2 Bb4:2 Gb4:2", rf: "5 4 2 5 3 2 4 3", lh: "E3_+Bb3_:16", lf: "5/1" },
        { chords: ["C7"], rh: "Eb4:2 Gb4:4 Bb4:4 Bb4_:2 Bb4:4", rf: "2 3 4 4 4", lh: "E3+Bb3:16", lf: "5/1" },
      ],
    },
    {
      id: 4,
      title: "4 · Fa7: triade di Re♭ maggiore (♭VI)",
      subtitle: "Re♭ – Fa – La♭ sopra Mi♭ – La",
      focus: "Battute 7–8",
      tempo: 100,
      firstMeasure: 7,
      swing: true,
      tips: ["Upper structure ♭VI: sopra Fa7 la triade di Re♭ maggiore (Re♭ – Fa – La♭).", "Rispetto a Fa: ♭13 (Re♭), fondamentale (Fa) e ♯9 (La♭, che suona contro il La della sinistra): Fa7(♯9 ♭13)."],
      measures: [
        { chords: ["F7"], rh: "Ab4:2 F4:2 Ab4:2 Db5_:2 Db5:2 Ab4:2 Db5:2 F5:2", rf: "2 1 2 4 4 1 2 3", lh: "Eb3_+A3_:16", lf: "5/1" },
        { chords: ["F7"], rh: "Ab5:2 F5:4 Db5:2 r:4 r:4", rf: "4 3 2", lh: "Eb3+A3:16", lf: "5/1" },
      ],
    },
  ],
};
