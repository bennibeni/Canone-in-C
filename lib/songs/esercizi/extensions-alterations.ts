// «Extensions & Alterations»: frase Fa∆ – Re7 – Sol m7 – Do7 – Fa∆ con none bemolle/aumentate e tredicesime
// bemolle sulle dominanti, dall'esempio fornito da Ben. Diteggiature proposte.
import type { Song } from "../../score";

export const estensioni: Song = {
  slug: "extensions-alterations",
  title: "Extensions & Alterations",
  composer: "Esercizio",
  credit: "Dall'esempio fornito; le diteggiature sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "F",
  baseKey: "F",
  progression: ["Fmaj7", "D7", "Gm7", "C7"],
  fullTips: [
    "Estensioni: none, undicesime e tredicesime aggiunte all'accordo. Alterazioni: le stesse note alzate o abbassate di un semitono (♭9, ♯9, ♯11, ♭13), tipiche degli accordi di dominante.",
    "Qui il giro è I – VI7 – ii – V7 in Fa: le alterazioni compaiono solo sulle due dominanti (Re7 e Do7) e si risolvono sugli accordi seguenti.",
    "Suonale lentamente sentendo la tensione della ♭9 e della ♯9 contro la terza dell'accordo nella sinistra.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Alterazioni sulle dominanti",
      subtitle: "Fa∆ – Re7 – Sol m7 – Do7 – Fa∆",
      focus: "Battute 1–5",
      tempo: 90,
      firstMeasure: 1,
      swing: true,
      tips: ["Sulle dominanti la melodia usa le alterazioni: su Re7 il Mi♭ (nona bemolle) e il Fa naturale (nona aumentata) sopra il Fa♯ (terza); su Do7 il Re♭ (♭9), il Mi♭ (♯9) e il La♭ (♭13).", "Battuta 2: Mi♭ – Fa – Mi♭ – Re è il disegno ♭9 – ♯9 – ♭9 – fondamentale; in battuta 4 lo stesso disegno su Do7: Re♭ – Mi♭ – Re♭ – Do.", "Il Sol♯ – La della battuta 2 è un'approssimazione cromatica alla nona (La) di Sol m7; i bequadri di Sol e Fa in battuta 3 annullano Sol♯ e Fa♯.", "Sull'accordo finale Fa∆ la destra tiene Mi–Do: la settima maggiore e la quinta, mentre la sinistra tiene Fa–La."],
      measures: [
        { chords: ["Fmaj7"], rh: "r:8 F4:2 G4:2 A4:2 C5:2", rf: "1 2 3 4", lh: "F3+A3:16", lf: "3/1" },
        { chords: ["D7"], rh: "F#4+Eb5:2 F5:2 Eb5:2 D5:2 G#4:2 A4:2 C5:2 Bb4_:2", rf: "1/4 5 4 3 1 2 4 3", lh: "D3_+C4_:12 D3+C4:2 G3_+Bb3_:2", lf: "5/1 5/1 2/1" },
        { chords: ["Gm7"], rh: "Bb4:2 D4:2 A4:2 G4_:2 G4:6 F4:2", rf: "3 1 4 3 3 2", lh: "G3+Bb3:16", lf: "2/1" },
        { chords: ["C7"], rh: "E4:2 Ab4:2 Bb4:2 C5:2 Db5:2 Eb5:2 Db5:2 E4_+C5_:2", rf: "1 2 3 1 2 3 2 1/5", lh: "C3+Bb3:12 C3+Bb3:2 F3_+A3_:2", lf: "5/1 5/1 3/1" },
        { chords: ["Fmaj7"], rh: "E4+C5:12 r:4", rf: "1/5", lh: "F3+A3:12 r:4", lf: "3/1" },
      ],
    },
  ],
};
