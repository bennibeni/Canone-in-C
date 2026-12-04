// «Rootless Voicing»: frase di 8 battute su Fa m7 – Si♭m7 – Mi♭7 – La♭∆ – Re♭∆ – Re m7 – Sol7 – Do∆
// con la sinistra a due note, dall'esempio fornito da Ben. Diteggiature proposte.
import type { Song } from "../../score";

export const rootless: Song = {
  slug: "rootless-voicing",
  title: "Rootless Voicing",
  composer: "Esercizio",
  credit: "Dall'esempio fornito; le diteggiature sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "Ab",
  baseKey: "Ab",
  progression: ["Fm7", "Bbm7", "Eb7", "Abmaj7", "Dbmaj7", "Dm7", "G7", "Cmaj7"],
  fullTips: [
    "Un voicing «rootless» lascia fuori la fondamentale (la suona il basso) e usa terza, settima ed estensioni (nona, tredicesima).",
    "Qui la sinistra tiene il minimo indispensabile (due note) e la melodia della destra porta le estensioni: ascolta quali note dell'accordo cadono sui tempi forti.",
    "Suonalo swing e lentamente, sentendo ogni nota della destra contro le due note della sinistra.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Frase sul giro in La♭ e Do",
      subtitle: "Fa m7 – Si♭m7 – Mi♭7 – La♭∆ – Re♭∆ – Re m7 – Sol7 – Do∆",
      focus: "Battute 1–8",
      tempo: 100,
      firstMeasure: 1,
      swing: true,
      tips: ["La sinistra tiene solo due note per accordo (fondamentale e settima, o settima e terza): la destra completa l'accordo con le note che mancano.", "Su Fa m7 la destra sale La♭ – Do – Mi♭ – Sol: terza, quinta, settima e nona. È un voicing «rootless», cioè senza fondamentale, suonato in arpeggio.", "Su Mi♭7 il Mi naturale (♭9) scende al Mi♭ di La♭∆; su Sol7 la frase usa Fa – La♭ – Si – Mi♭ (settima, ♭9, terza, ♭13) e si risolve sul Re (nona) di Do∆.", "Il giro è Fa m7 – Si♭m7 – Mi♭7 – La♭∆ – Re♭∆, poi II – V – I in Do: due tonalità a una terza maggiore di distanza."],
      measures: [
        { chords: ["Fm7"], rh: "r:8 Ab4:2 C5:2 Eb5:2 G5:2", rf: "1 2 3 5", lh: "F3+Eb4:16", lf: "5/1" },
        { chords: ["Bbm7"], rh: "F5:4 [Db5 Eb5 Db5]:4 Bb4:4 Ab4:4", rf: "4 2 3 2 1 2", lh: "Bb3+Db4:16", lf: "2/1" },
        { chords: ["Eb7"], rh: "G4:2 G4:2 Bb4:4 Db5:4 E5:4", rf: "1 1 2 3 4", lh: "Eb3+Db4:16", lf: "5/1" },
        { chords: ["Abmaj7"], rh: "Eb5:2 C5:2 Ab4:2 G4_:2 G4:2 Gb4:4 F4_:2", rf: "4 3 2 1 1 2 1", lh: "Ab3+C4:16", lf: "2/1" },
        { chords: ["Dbmaj7"], rh: "F4:6 Ab4:4 C5:2 Eb5:4", rf: "1 2 3 4", lh: "Db3+C4:16", lf: "5/1" },
        { chords: ["Dm7", "G7"], rh: "E5:2 C5:2 A4:2 G4:2 F4:2 Ab4:2 B4:2 Eb5:2", rf: "4 3 2 1 2 3 4 5", lh: "D3+C4:8 G3+B3:8", lf: "5/1 2/1" },
        { chords: ["Cmaj7"], rh: "D5:16", rf: "4", lh: "C3+B3:16", lf: "5/1" },
        { chords: ["Cmaj7"], rh: "r:16", rf: "", lh: "r:16", lf: "" },
      ],
    },
  ],
};
