// «Progressione di Linda»: C – C7M – C7 – F – Fm – C – D/F# – Gsus4 – G, dal video fornito da Ben.
// Il basso scende per semitoni (Do – Si – Si♭ – La – La♭ – Sol – Fa♯ – Sol): gli accordi sono scritti
// con il basso (Do7M/Si, Do7/Si♭, Fa/La, Fam/La♭, Do/Sol). Posizioni e diteggiature proposte.
import type { Song } from "../../score";

export const progressioneLinda: Song = {
  slug: "progressione-di-linda",
  title: "Progressione di Linda",
  composer: "Esercizio",
  credit: "Progressione dal video fornito; rivolti ricavati dall'audio, diteggiature proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C", "Cmaj7/B", "C7/Bb", "F/A", "Fm/Ab", "C/G", "D/F#", "Gsus4", "G"],
  fullTips: [
    "Nel video le sigle sono C – C7M – C7 – F – Fm – C – D/F# – Gsus4 – G, ma ogni accordo è suonato con un basso diverso: la nota più grave scende di semitono a ogni battuta (Do – Si – Si♭ – La – La♭ – Sol – Fa♯) e poi torna al Sol.",
    "La destra si muove pochissimo: Sol–Do–Mi per Do, Do7M e Do7; La–Do–Fa e La♭–Do–Fa per Fa e Fam; di nuovo Sol–Do–Mi su Do/Sol; La–Re–Fa♯, Sol–Do–Re e Sol–Si–Re per il finale.",
    "Il Fam (La♭) è l'accordo «malinconico» preso in prestito dalla tonalità minore; Re/Fa♯ e Sol preparano il ritorno a Do: attiva «Ripeti» per suonarla in ciclo.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Accordi tenuti",
      subtitle: "La destra ferma, il basso che scende",
      focus: "Battute 1–8",
      tempo: 70,
      firstMeasure: 1,
      tips: [
        "La destra tiene la stessa posizione Sol–Do–Mi per le prime tre battute: cambia solo il basso della sinistra, che scende di semitono (Do → Si → Si♭). Così Do diventa Do7M/Si e poi Do7/Si♭.",
        "Battute 4–5: la destra passa a La–Do–Fa e poi a La♭–Do–Fa (dita 1–2–5): si muove solo il pollice, di un semitono, insieme al basso La → La♭.",
        "Battuta 7: Re/Fa♯ (La–Re–Fa♯) sale per grado da Sol–Do–Mi; il Fa♯ al basso è la sensibile che porta al Sol.",
      ],
      measures: [
        { chords: ["C"], rh: "G4+C5+E5:16", rf: "1/3/5", lh: "C3:16", lf: "5" },
        { chords: ["Cmaj7/B"], rh: "G4+C5+E5:16", rf: "1/3/5", lh: "B2:16", lf: "5" },
        { chords: ["C7/Bb"], rh: "G4+C5+E5:16", rf: "1/3/5", lh: "Bb2:16", lf: "5" },
        { chords: ["F/A"], rh: "A4+C5+F5:16", rf: "1/2/5", lh: "A2:16", lf: "5" },
        { chords: ["Fm/Ab"], rh: "Ab4+C5+F5:16", rf: "1/2/5", lh: "Ab2:16", lf: "5" },
        { chords: ["C/G"], rh: "G4+C5+E5:16", rf: "1/3/5", lh: "G2:16", lf: "5" },
        { chords: ["D/F#"], rh: "A4+D5+F#5:16", rf: "1/3/5", lh: "F#2:16", lf: "5" },
        { chords: ["Gsus4", "G"], rh: "G4+C5+D5:8 G4+B4+D5:8", rf: "1/4/5 1/3/5", lh: "G2:16", lf: "5" },
      ],
    },
    {
      id: 2,
      title: "2 · Accordi in semiminime",
      subtitle: "Quattro accordi per battuta, basso in minime",
      focus: "Battute 1–8",
      tempo: 80,
      firstMeasure: 1,
      tips: [
        "La destra ribatte l'accordo su ogni tempo, la sinistra suona il basso sul primo e sul terzo tempo.",
        "Ultima battuta: due tempi di Sol sus4 (Sol–Do–Re, dita 1–4–5) e due di Sol (Sol–Si–Re, 1–3–5): il Do scende al Si.",
      ],
      measures: [
        { chords: ["C"], rh: "G4+C5+E5:4 G4+C5+E5:4 G4+C5+E5:4 G4+C5+E5:4", rf: "1/3/5 1/3/5 1/3/5 1/3/5", lh: "C3:8 C3:8", lf: "5 5" },
        { chords: ["Cmaj7/B"], rh: "G4+C5+E5:4 G4+C5+E5:4 G4+C5+E5:4 G4+C5+E5:4", rf: "1/3/5 1/3/5 1/3/5 1/3/5", lh: "B2:8 B2:8", lf: "5 5" },
        { chords: ["C7/Bb"], rh: "G4+C5+E5:4 G4+C5+E5:4 G4+C5+E5:4 G4+C5+E5:4", rf: "1/3/5 1/3/5 1/3/5 1/3/5", lh: "Bb2:8 Bb2:8", lf: "5 5" },
        { chords: ["F/A"], rh: "A4+C5+F5:4 A4+C5+F5:4 A4+C5+F5:4 A4+C5+F5:4", rf: "1/2/5 1/2/5 1/2/5 1/2/5", lh: "A2:8 A2:8", lf: "5 5" },
        { chords: ["Fm/Ab"], rh: "Ab4+C5+F5:4 Ab4+C5+F5:4 Ab4+C5+F5:4 Ab4+C5+F5:4", rf: "1/2/5 1/2/5 1/2/5 1/2/5", lh: "Ab2:8 Ab2:8", lf: "5 5" },
        { chords: ["C/G"], rh: "G4+C5+E5:4 G4+C5+E5:4 G4+C5+E5:4 G4+C5+E5:4", rf: "1/3/5 1/3/5 1/3/5 1/3/5", lh: "G2:8 G2:8", lf: "5 5" },
        { chords: ["D/F#"], rh: "A4+D5+F#5:4 A4+D5+F#5:4 A4+D5+F#5:4 A4+D5+F#5:4", rf: "1/3/5 1/3/5 1/3/5 1/3/5", lh: "F#2:8 F#2:8", lf: "5 5" },
        { chords: ["Gsus4", "G"], rh: "G4+C5+D5:4 G4+C5+D5:4 G4+B4+D5:4 G4+B4+D5:4", rf: "1/4/5 1/4/5 1/3/5 1/3/5", lh: "G2:8 G2:8", lf: "5 5" },
      ],
    },
    {
      id: 3,
      title: "3 · Accordi spezzati",
      subtitle: "Destra in crome: bassa – centrale – alta – centrale",
      focus: "Battute 1–8",
      tempo: 80,
      firstMeasure: 1,
      tips: [
        "La destra suona le tre note dell'accordo una alla volta, due volte per battuta; la sinistra tiene il basso per tutta la battuta.",
        "Ascolta la linea del basso: Do – Si – Si♭ – La – La♭ – Sol – Fa♯ – Sol. È lei che dà il carattere alla progressione.",
      ],
      measures: [
        { chords: ["C"], rh: "G4:2 C5:2 E5:2 C5:2 G4:2 C5:2 E5:2 C5:2", rf: "1 3 5 3 1 3 5 3", lh: "C3:16", lf: "5" },
        { chords: ["Cmaj7/B"], rh: "G4:2 C5:2 E5:2 C5:2 G4:2 C5:2 E5:2 C5:2", rf: "1 3 5 3 1 3 5 3", lh: "B2:16", lf: "5" },
        { chords: ["C7/Bb"], rh: "G4:2 C5:2 E5:2 C5:2 G4:2 C5:2 E5:2 C5:2", rf: "1 3 5 3 1 3 5 3", lh: "Bb2:16", lf: "5" },
        { chords: ["F/A"], rh: "A4:2 C5:2 F5:2 C5:2 A4:2 C5:2 F5:2 C5:2", rf: "1 2 5 2 1 2 5 2", lh: "A2:16", lf: "5" },
        { chords: ["Fm/Ab"], rh: "Ab4:2 C5:2 F5:2 C5:2 Ab4:2 C5:2 F5:2 C5:2", rf: "1 2 5 2 1 2 5 2", lh: "Ab2:16", lf: "5" },
        { chords: ["C/G"], rh: "G4:2 C5:2 E5:2 C5:2 G4:2 C5:2 E5:2 C5:2", rf: "1 3 5 3 1 3 5 3", lh: "G2:16", lf: "5" },
        { chords: ["D/F#"], rh: "A4:2 D5:2 F#5:2 D5:2 A4:2 D5:2 F#5:2 D5:2", rf: "1 3 5 3 1 3 5 3", lh: "F#2:16", lf: "5" },
        { chords: ["Gsus4", "G"], rh: "G4:2 C5:2 D5:2 C5:2 G4:2 B4:2 D5:2 B4:2", rf: "1 4 5 4 1 3 5 3", lh: "G2:16", lf: "5" },
      ],
    },
  ],
};
