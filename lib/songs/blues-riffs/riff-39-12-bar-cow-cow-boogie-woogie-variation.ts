// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 39: 12-Bar Cow Cow Boogie-Woogie Variation.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r39_12_bar_cow_cow_boogie_woogie_variation: Song = {
  slug: "riff-39-12-bar-cow-cow-boogie-woogie-variation",
  title: "39 · 12-Bar Cow Cow Boogie-Woogie Variation",
  composer: "Ed Baker",
  credit: "Esempio 39 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C7", "F7", "C7", "G7", "C"],
  fullTips: ["Dal libro: Ecco un assolo completo con le crome dritte, che ricorda il «Cow-Cow Boogie» di Cow-Cow Davenport. La struttura armonica è un po' diversa. Il riempitivo della battuta 4 usa il ritmo per cambiare la tessitura e impiega le sospensioni per dare movimento. Quando suono l'accordo di IV passo anche alla scala pentatonica di Fa (Fa Sol La Do Re), per aprire l'assolo, prima di tornare alla pentatonica di Do (Do Re Mi Sol La). Nota come alcuni di questi riff in pratica disegnano l'accordo che si sta suonando.", "Crome dritte, niente swing. Le prime tre battute: la destra tiene l'accordo Si♭–Mi–Do mentre la sinistra suona in ottave la linea dell'esempio 31.", "Battute 5–6: sul Fa la destra passa alla pentatonica di Fa; battute 7–8: il classico gruppo di tre semicrome (Mi♭/Sol – Mi/Sol – Sol) che si sposta rispetto al tempo.", "La sinistra cambia spesso: ottave, ottave spezzate che salgono e scendono, Sol grave alternato."],
  parts: [
    {
      id: 1,
      title: "Battute 1–4",
      subtitle: "Do7",
      focus: "Battute 1–4",
      tempo: 100,
      firstMeasure: 1,
      tips: ["Battuta 4: il riempitivo cambia ritmo (semicrome, pause, note legate) e usa le sospensioni Fa/La sopra il Do."],
      measures: [
        { chords: ["C7"], rh: "Bb4+E5+C6:16", rf: "1/2/5", lh: "C3+C4:2 Bb2+Bb3:2 A2+A3:2 G2+G3:2 Eb2+Eb3:2 E2+E3:2 Eb2+Eb3:2 E2+E3:2" },
        { chords: ["C7"], rh: "Bb4+E5+C6:16", lh: "C3+C4:2 Bb2+Bb3:2 A2+A3:2 G2+G3:2 Eb2+Eb3:2 E2+E3:2 Eb2+Eb3:2 E2+E3:2" },
        { chords: ["C7"], rh: "Bb4+E5+C6:16", lh: "C2+C3:2 Bb1+Bb2:2 A1+A2:2 G1+G2:2 Eb1+Eb2:2 E1+E2:2 Eb1+Eb2:2 E1+E2:2" },
        { chords: ["C7"], rh: "Bb4+Eb5+G5:1 E5:1 r:1 C5+F5+A5:1 r:2 Eb5~Bb4+E5+G5:3 C5+F5+A5:3 Eb5~Bb4+E5+G5:4", rf: "1/2/3 2 1/2/4 1/2/3 1/2/4 1/2/3", lh: "G1:2 C2:2 G1:2 D2:2 G1:2 Eb2:2 G1:2 E2:2" },
      ],
    },
    {
      id: 2,
      title: "Battute 5–8",
      subtitle: "Fa7 → Do7",
      focus: "Battute 5–8",
      tempo: 100,
      firstMeasure: 5,
      tips: ["Battute 7–8: il disegno è di tre semicrome ma la battuta ne ha sedici, quindi l'accento cade ogni volta su un punto diverso."],
      measures: [
        { chords: ["F7"], rh: "r:2 B5~C6+F6:3 Bb5+D6:3 Ab5+C6:1 A5+C6:1 F5:2 Bb5+D6:2 C5:2", rf: "3/5 2/4 2/3 2/3 1 3/5 1", lh: "F1:2 F2:2 A1:2 A2:2 C2:2 C3:2 D2:2 D3:2" },
        { chords: ["F7"], rh: "Ab5+C6:1 A5+C6:1 F5:1 C5:1 Bb4+F5:2 Ab4+F5:2 A4+F5:2 A4+F5:2 G4+Eb5:2 F4+D5:2", rf: "3/5 3 2 1 2/5 2/5 2/0 2/5 1/4 1/4", lh: "Eb2:2 Eb3:2 D2:2 D3:2 C2:2 C3:2 A1:2 A2:2" },
        { chords: ["C7"], rh: "Eb5+G5_:1 E5+G5:1 G4:1 Eb5+G5_:1 E5+G5:1 G4:1 Eb5+G5_:1 E5+G5:1 G4:1 Eb5+G5_:1 E5+G5:1 G4:1 Eb5+G5_:1 E5+G5:1 G4:1 Eb5+G5_:1", rf: "3/5 3/5 1 3/5 3/5 1 3/5 3/5 1 3/5 3/5 1 3/5 3/5 1 3/5", lh: "C2:2 C3:2 Bb1:2 Bb2:2 A1:2 A2:2 G1:2 G2:2" },
        { chords: ["C7"], rh: "E5+G5:1 G4:1 Eb5+G5_:1 E5+G5:1 G4:1 Eb5+G5_:1 E5+G5:1 G4:1 Eb5+G5_:1 E5+G5:1 G4:1 Eb5+G5_:1 E5+G5:1 G4:1 Eb5+G5_:1 E5+G5:1", rf: "3/5 1 3/5 3/5 1 3/5 3/5 1 3/5 3/5 1 3/5 3/5 1 3/5 3/5", lh: "C2:2 C3:2 Bb1:2 Bb2:2 A1:2 A2:2 Ab1:2 Ab2:2" },
      ],
    },
    {
      id: 3,
      title: "Battute 9–13",
      subtitle: "Sol7 → Do",
      focus: "Battute 9–13",
      tempo: 100,
      firstMeasure: 9,
      tips: ["Battuta 10: ottave che salgono sulla pentatonica di Do con la terza bemolle (Mi♭ → Mi), mentre il basso sale Sol–La–Si♭–Si.", "Battuta 11: la sinistra scende Do–Si♭–La–La♭ sotto Do, Do7/Si♭, Fa/La, Fam/La♭."],
      measures: [
        { chords: ["G7"], rh: "G4:2 G5:2 G4:2 G4:2 A4+A5:2 G4+G5:4 [Eb5 D5 C5]:2", rf: "0 0 0 0 0/0 0/0 3 3 2", lh: "G1:2 G2:2 G1:2 G2:2 G1:2 G2:2 G1:2 G2:2" },
        { chords: ["G7"], rh: "G4+G5:2 A4+A5:2 C5+C6:2 D5+D6:2 Eb5+Eb6:2 E5+E6:2 G4+G5:2 A4+A5:2", lh: "G1:2 G2:2 A1:2 A2:2 Bb1:2 Bb2:2 B1:2 B2:2" },
        { chords: ["C", "C7/Bb", "F/A", "Fm/Ab"], rh: "C5+C6:2 C5+C6:2 Eb5+Eb6:2 C5+C6:2 Eb5+Eb6:2 E5+E6:2 G4+G5:2 A4+A5:2", lh: "C2:2 C3:2 Bb1:2 Bb2:2 A1:2 A2:2 Ab1:2 Ab2:2" },
        { chords: ["C/G", "G"], rh: "C5+C6:2 G4+G5:3 G4+G5:2 G4:1 [Eb5+G5 D5 C5]:2 G4:2 F4+D5:2 Eb4+C5:2", rf: "0/0 0/0 0/0 0 3/5 3 2 1 2/5 2/5", lh: "G1:2 G2:2 G1:2 G2:2 G1:2 G2:2 G1:2 G2:2" },
        { chords: ["C"], rh: "C4+E4+G4+C5:4 r:4 r:8", lh: "C2+C3:4 r:4 r:8" },
      ],
    },
  ],
};
