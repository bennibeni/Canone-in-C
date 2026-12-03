// «Straight 8s & Swung 8s»: la stessa frase in Si♭ con crome dritte, swing scritto in terzine,
// swing come nel 12/8 e crome scritte dritte suonate swing. Dagli esempi forniti da Ben; diteggiature proposte.
import type { Song } from "../../score";

export const straightSwung: Song = {
  slug: "straight-8s-swung-8s",
  title: "Straight 8s & Swung 8s",
  composer: "Esercizio",
  credit: "Dagli esempi in 4/4 con terzine e in 12/8; la sinistra e le diteggiature sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "Bb",
  baseKey: "Bb",
  progression: ["Bb7", "F7"],
  fullTips: [
    "La stessa frase (Si♭ – Re – La – La♭ – Sol – Mi♭ – Re♭ – Si♭, poi La) suonata in quattro modi: crome dritte, swing scritto con le terzine, swing come nel 12/8 e crome scritte dritte ma suonate swing.",
    "Le parti 3 e 4 suonano uguali: lo swing si può scrivere con le terzine (o in 12/8) oppure con crome normali e l'indicazione «Swing feel».",
    "Il 12/8 dell'esempio è riscritto in 4/4 con le terzine, perché l'app usa il 4/4: ogni gruppo di tre crome del 12/8 è una terzina di un movimento.",
    "La sinistra (accordi tenuti di Si♭7 e Fa7) non è negli esempi: serve solo a dare l'armonia.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Crome dritte (straight 8s)",
      subtitle: "Otto crome uguali",
      focus: "Battute 1–2",
      tempo: 96,
      firstMeasure: 1,
      tips: ["Le crome dritte dividono il movimento in due metà uguali: conta «1 e 2 e 3 e 4 e».", "Diteggiatura: dal Si♭ al La col 5, poi scendi 4-3-2-1; il 3 passa sopra il pollice per il Si♭ finale e il 2 prende il La."],
      measures: [
        { chords: ["Bb7"], rh: "Bb3:2 D4:2 A4:2 Ab4:2 G4:2 Eb4:2 Db4:2 Bb3:2", rf: "1 2 5 4 3 2 1 3", lh: "Bb2+F3:16", lf: "5/1" },
        { chords: ["F7"], rh: "A3:12 r:4", rf: "2", lh: "F2+C3:16", lf: "5/1" },
      ],
    },
    {
      id: 2,
      title: "2 · Crome swing scritte con le terzine",
      subtitle: "Croma – pausa – croma in terzina",
      focus: "Battute 3–4",
      tempo: 96,
      firstMeasure: 3,
      tips: ["Ogni movimento è una terzina: la prima nota sul primo terzo, pausa sul secondo, la seconda nota sul terzo. Conta «1 – ta – ti, 2 – ta – ti…» e suona solo «1» e «ti».", "Le note sono corte e staccate: è lo swing «secco»."],
      measures: [
        { chords: ["Bb7"], rh: "[Bb3 r D4]:4 [A4 r Ab4]:4 [G4 r Eb4]:4 [Db4 r Bb3]:4", rf: "1 2 5 4 3 2 1 3", lh: "Bb2+F3:16", lf: "5/1" },
        { chords: ["F7"], rh: "A3:12 r:4", rf: "2", lh: "F2+C3:16", lf: "5/1" },
      ],
    },
    {
      id: 3,
      title: "3 · Crome swing come nel 12/8",
      subtitle: "Semiminima + croma in terzina",
      focus: "Battute 5–6",
      tempo: 96,
      firstMeasure: 5,
      tips: ["Nel 12/8 lo stesso ritmo si scrive semiminima + croma: la prima nota dura due terzi del movimento, la seconda un terzo. Qui è scritto in 4/4 con le terzine, perché l'app usa il 4/4.", "Rispetto alla parte 2 la prima nota è tenuta (legato): è lo swing più comune."],
      measures: [
        { chords: ["Bb7"], rh: "[Bb3:2 D4]:4 [A4:2 Ab4]:4 [G4:2 Eb4]:4 [Db4:2 Bb3]:4", rf: "1 2 5 4 3 2 1 3", lh: "Bb2+F3:16", lf: "5/1" },
        { chords: ["F7"], rh: "A3:12 r:4", rf: "2", lh: "F2+C3:16", lf: "5/1" },
      ],
    },
    {
      id: 4,
      title: "4 · Crome scritte dritte, suonate swing",
      subtitle: "Come si legge nei brani jazz e blues",
      focus: "Battute 7–8",
      tempo: 96,
      firstMeasure: 7,
      swing: true,
      tips: ["Lo spartito è quello della parte 1, ma con l'indicazione «Swing feel» (opzione «Swing» attiva) le crome si suonano lunga–corta, esattamente come nella parte 3.", "Prova a spegnere e riaccendere «Swing» per sentire la differenza sulla stessa pagina."],
      measures: [
        { chords: ["Bb7"], rh: "Bb3:2 D4:2 A4:2 Ab4:2 G4:2 Eb4:2 Db4:2 Bb3:2", rf: "1 2 5 4 3 2 1 3", lh: "Bb2+F3:16", lf: "5/1" },
        { chords: ["F7"], rh: "A3:12 r:4", rf: "2", lh: "F2+C3:16", lf: "5/1" },
      ],
    },
  ],
};
