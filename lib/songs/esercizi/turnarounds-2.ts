// «Turnarounds [2]»: il giro I – vi – ii – V in Fa (anche con Re7) con tre melodie dagli esempi forniti da Ben.
// La sinistra della parte 3 e le diteggiature sono proposte.
import type { Song } from "../../score";

export const turnarounds2: Song = {
  slug: "turnarounds-2",
  title: "Turnarounds [2]",
  composer: "Esercizio",
  credit: "Dagli esempi forniti; la sinistra della parte 3 e le diteggiature sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "F",
  baseKey: "F",
  progression: ["Fmaj7", "Dm7", "Gm7", "C7"],
  fullTips: [
    "Il turnaround I – vi – ii – V (Fa∆, Re m7, Sol m7, Do7) è il giro più usato nel jazz per tornare alla tonica.",
    "In ogni parte la melodia mette una nota dell'accordo sul primo movimento di ogni battuta (i riquadri dell'esempio) e la collega alla successiva con note di passaggio.",
    "Nella parte 3 il Re m7 diventa Re7 (dominante secondaria del Sol m7).",
    "Ogni parte è un giro di 4 battute con il ritornello: usa «Ripeti» per suonarlo più volte.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Il turnaround I – vi – ii – V",
      subtitle: "Fa∆ – Re m7 – Sol m7 – Do7",
      focus: "Battute 1–4",
      tempo: 100,
      firstMeasure: 1,
      swing: true,
      tips: ["Il giro I – vi – ii – V in Fa: Fa maj7, Re m7, Sol m7, Do7, poi si ricomincia (opzione «Ripeti»).", "Le note nei riquadri dell'esempio sono note dell'accordo sul primo movimento: La su Fa∆, Fa su Re m7, Si♭ su Sol m7, Mi su Do7.", "Alla fine il Sol♯ sale di semitono al La della battuta 1: un'approssimazione cromatica che chiude il giro.", "La sinistra tiene due o tre note per accordo; su Sol m7 l'ultima croma anticipa il Do7 (Do–Si♭)."],
      measures: [
        { chords: ["Fmaj7"], rh: "A4:6 D5:2 C5:2 A4:2 G4:4", rf: "2 5 4 2 1", lh: "F3+A3:16", lf: "5/3" },
        { chords: ["Dm7"], rh: "F4:6 F4:2 G4:4 A4:4", rf: "1 1 2 3", lh: "D3+C4:16", lf: "5/1" },
        { chords: ["Gm7"], rh: "Bb4:4 C5:4 [Bb4 C5 Bb4]:4 A4:2 G4_:2", rf: "4 5 4 5 4 3 2", lh: "G3_+Bb3_:12 G3+Bb3:2 C3_+Bb3_:2", lf: "3/1 3/1 5/1" },
        { chords: ["C7"], rh: "G4:6 E4:2 F4:2 G4:2 G#4:4", rf: "2 1 2 3 4", lh: "C3+Bb3:16", lf: "5/1" },
      ],
    },
    {
      id: 2,
      title: "2 · La stessa idea più in alto",
      subtitle: "Note guida Do, Do, Fa, Si♭",
      focus: "Battute 5–8",
      tempo: 100,
      firstMeasure: 5,
      swing: true,
      tips: ["Stesso giro e stessa sinistra; la melodia parte dal Do (la quinta di Fa) e scende cromaticamente Mi – Mi♭ – Re – Do.", "Il Do legato diventa la settima di Re m7: la stessa nota cambia funzione quando cambia l'accordo.", "Su Sol m7 il Fa (settima) e la terzina Mi – Fa – Mi; il Si♭ legato è la settima di Do7."],
      measures: [
        { chords: ["Fmaj7"], rh: "C5:6 G5:2 E5:2 Eb5:2 D5:2 C5_:2", rf: "1 5 3 3 2 1", lh: "F3+A3:16", lf: "5/3" },
        { chords: ["Dm7"], rh: "C5:6 C5:2 D5:4 E5:4", rf: "1 1 2 3", lh: "D3+C4:16", lf: "5/1" },
        { chords: ["Gm7"], rh: "F5:4 [E5 F5 E5]:4 D5:4 C5:2 Bb4_:2", rf: "5 4 5 4 3 2 1", lh: "G3_+Bb3_:12 G3+Bb3:2 C3_+Bb3_:2", lf: "3/1 3/1 5/1" },
        { chords: ["C7"], rh: "Bb4:6 Bb4:2 C5:4 D5:4", rf: "1 1 2 3", lh: "C3+Bb3:16", lf: "5/1" },
      ],
    },
    {
      id: 3,
      title: "3 · Con il Re7",
      subtitle: "Fa∆ – Re7 – Sol m7 – Do7",
      focus: "Battute 9–12",
      tempo: 100,
      firstMeasure: 9,
      swing: true,
      tips: ["Il vi diventa dominante (Re7 invece di Re m7): il Fa♯ della melodia è la sua terza e spinge verso Sol m7.", "Su Sol m7 il Fa torna naturale (settima dell'accordo); su Do7 la melodia insiste sul Mi, la terza.", "La sinistra aggiunge il Fa♯ all'accordo di Re7; il resto è come nelle parti 1 e 2."],
      measures: [
        { chords: ["Fmaj7"], rh: "F5:4 D5:4 C5:2 A4:2 G4:4", rf: "5 4 3 2 1", lh: "F3+A3:16", lf: "5/3" },
        { chords: ["D7"], rh: "F#4:6 F#4:2 G4:4 A4:4", rf: "1 1 2 3", lh: "D3+F#3+C4:16", lf: "5/3/1" },
        { chords: ["Gm7"], rh: "Bb4:4 [A4 Bb4 A4]:4 G4:4 F4:4", rf: "4 3 4 3 2 1", lh: "G3_+Bb3_:12 G3+Bb3:2 C3_+Bb3_:2", lf: "3/1 3/1 5/1" },
        { chords: ["C7"], rh: "E4:2 E4_:2 E4:2 E4:2 F4:4 G4:4", rf: "1 1 1 1 2 3", lh: "C3+Bb3:16", lf: "5/1" },
      ],
    },
  ],
};
