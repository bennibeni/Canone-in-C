// «Tritone Substitution»: II – ♭II7 – I in Sol (La m7 – La♭7 – Sol∆) con la scala diminuita sul La♭7,
// dall'esempio fornito da Ben. Diteggiature proposte.
import type { Song } from "../../score";

export const tritono: Song = {
  slug: "tritone-substitution",
  title: "Tritone Substitution",
  composer: "Esercizio",
  credit: "Dall'esempio fornito; le diteggiature sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "G",
  baseKey: "G",
  progression: ["Am7", "Ab7", "Gmaj7"],
  fullTips: [
    "Due accordi di settima a distanza di tritono (Re7 e La♭7) condividono la terza e la settima scambiate: Fa♯–Do in Re7, Do–Sol♭ in La♭7. Per questo uno può prendere il posto dell'altro.",
    "La II – V – I La m7 – Re7 – Sol∆ diventa La m7 – La♭7 – Sol∆: il basso scende di semitono verso la tonica.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · II – ♭II7 – I in Sol",
      subtitle: "La m7 – La♭7 – Sol∆",
      focus: "Battute 1–4",
      tempo: 100,
      firstMeasure: 1,
      swing: true,
      tips: ["La sostituzione di tritono: al posto di Re7 (il V di Sol) si suona La♭7, la dominante a distanza di tritono. I due accordi hanno lo stesso tritono (Fa♯/Sol♭ e Do).", "Il basso scende cromaticamente La – La♭ – Sol invece di saltare La – Re – Sol, e la settima scende Sol – Sol♭ – Fa♯: la sinistra si muove solo di semitono.", "Su La♭7 la destra suona la scala diminuita semitono-tono di La♭ (La♭ – La – Si – Do – Re – Mi♭ – Fa – Sol♭), come indica l'esempio.", "La frase su La m7 sale Re – Mi♭ – Mi con una terzina cromatica e il Fa naturale porta al Sol♭ di La♭7; tutto si risolve sul Si (terza) di Sol∆."],
      measures: [
        { chords: ["Am7"], rh: "r:2 C4:2 [D4 Eb4 E4]:4 B4:2 A4:2 E4:2 F4:2", rf: "1 2 3 1 5 4 1 2", lh: "A2+G3:16", lf: "5/1" },
        { chords: ["Ab7"], rh: "Gb4:2 Ab4:2 A4:2 B4:2 C5:2 Eb5:2 D5:2 C5:2", rf: "3 4 1 2 3 4 3 2", lh: "Ab2+Gb3:16", lf: "5/1" },
        { chords: ["Gmaj7"], rh: "B4:16", rf: "1", lh: "G2+F#3:16", lf: "5/1" },
        { chords: ["Gmaj7"], rh: "r:16", rf: "", lh: "r:16", lf: "" },
      ],
    },
  ],
};
