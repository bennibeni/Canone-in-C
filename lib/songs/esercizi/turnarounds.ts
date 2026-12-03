// Turnaround I – vi – IV – V in Fa: accordi, arpeggi e due esempi «Swing feel» forniti da Ben
// (le parti 3 e 4). Diteggiature proposte.
import type { Song } from "../../score";

export const turnarounds: Song = {
  slug: "turnarounds",
  title: "Turnaround I – vi – IV – V",
  composer: "Esercizio",
  credit: "Esercizi sul turnaround I – vi – IV – V; parti 3 e 4 dagli esempi «Swing feel»; diteggiature proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "F",
  baseKey: "F",
  progression: ["F", "Dm", "Bb", "C"],
  fullTips: [
    "Il turnaround I – vi – IV – V (in Fa: Fa, Re minore, Si♭, Do) è uno dei giri più usati nel pop e nel rock: lo trovi in «Every Breath You Take» e nella strofa di «Crocodile Rock».",
    "Le parti vanno dalla più semplice alla più ricca: accordi tenuti, accordi arpeggiati, un accompagnamento swing a seste e una melodia con acciaccature.",
    "Con il menu Tonalità puoi spostare tutto: in La♭ è il giro di «Every Breath You Take», in Sol quello di «Crocodile Rock».",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Gli accordi I – vi – IV – V",
      subtitle: "Fa – Re minore – Si♭ – Do",
      focus: "Battute 1–4",
      tempo: 72,
      firstMeasure: 1,
      tips: ["Il turnaround I – vi – IV – V riporta sempre alla tonica: in Fa sono Fa, Re minore, Si♭ e Do.", "Nella destra il Fa resta fermo col pollice nei primi tre accordi; si muovono solo le dita in alto. Sul Do la mano scende di un semitono (Mi).", "È il giro di «Every Breath You Take» (lì in La♭) e della strofa di «Crocodile Rock» (in Sol): prova a trasportarlo con il menu Tonalità."],
      measures: [
        { chords: ["F"], rh: "F4+A4+C5:16", rf: "1/3/5", lh: "F2+F3:16", lf: "5/1" },
        { chords: ["Dm"], rh: "F4+A4+D5:16", rf: "1/3/5", lh: "D2+D3:16", lf: "5/1" },
        { chords: ["Bb"], rh: "F4+Bb4+D5:16", rf: "1/3/5", lh: "Bb1+Bb2:16", lf: "5/1" },
        { chords: ["C"], rh: "E4+G4+C5:16", rf: "1/2/5", lh: "C2+C3:16", lf: "5/1" },
      ],
    },
    {
      id: 2,
      title: "2 · Gli accordi arpeggiati",
      subtitle: "Crome dritte, stile pop",
      focus: "Battute 5–8",
      tempo: 104,
      firstMeasure: 5,
      tips: ["Ogni accordo arpeggiato in otto crome dritte, sale e scende: è il modo di accompagnare dei brani pop come «Every Breath You Take».", "Stessa diteggiatura per tutti gli accordi (1-2-3-5-3-2-1-2): cambia solo la posizione della mano.", "La sinistra suona fondamentale e quinta a minime."],
      measures: [
        { chords: ["F"], rh: "F4:2 A4:2 C5:2 F5:2 C5:2 A4:2 F4:2 A4:2", rf: "1 2 3 5 3 2 1 2", lh: "F2:8 C3:8", lf: "5 1" },
        { chords: ["Dm"], rh: "D4:2 F4:2 A4:2 D5:2 A4:2 F4:2 D4:2 F4:2", rf: "1 2 3 5 3 2 1 2", lh: "D2:8 A2:8", lf: "5 1" },
        { chords: ["Bb"], rh: "D4:2 F4:2 Bb4:2 D5:2 Bb4:2 F4:2 D4:2 F4:2", rf: "1 2 4 5 4 2 1 2", lh: "Bb1:8 F2:8", lf: "5 1" },
        { chords: ["C"], rh: "E4:2 G4:2 C5:2 E5:2 C5:2 G4:2 E4:2 G4:2", rf: "1 2 4 5 4 2 1 2", lh: "C2:8 G2:8", lf: "5 1" },
      ],
    },
    {
      id: 3,
      title: "3 · Il turnaround con le seste",
      subtitle: "Swing feel",
      focus: "Battute 9–12",
      tempo: 100,
      firstMeasure: 9,
      swing: true,
      tips: ["Battuta 3: seste che salgono cromaticamente (Re/Si♭ → Mi♭/Do → Mi/Do♯ → Fa/Re); battuta 4: seste che scendono (Sol/Mi → Sol♭/Mi♭ → Fa/Re → Mi/Do). Tieni il pollice sulla nota bassa e il 4 (o il 5) su quella alta, spostando la mano di semitono in semitono.", "La sinistra suona basso e accordo a minime; sul Do l'accordo è Sol/Si♭ (Do7) anticipato e legato."],
      measures: [
        { chords: ["F"], rh: "r:6 F3:2 A3:2 C4:2 D4:2 C4:2", rf: "1 2 3 4 3", lh: "F2:8 A2+C3+F3:8", lf: "5 5/3/1" },
        { chords: ["Dm"], rh: "F4:4 F4:2 D4:2 F4:2 A4_:2 A4:4", rf: "2 2 1 2 4 4", lh: "D2:8 D3+A3:8", lf: "5 5/1" },
        { chords: ["Bb"], rh: "D4+Bb4:2 D4+Bb4:2 Eb4+C5:4 E4+C#5:4 F4+D5:4", rf: "1/4 1/4 1/4 1/4 1/5", lh: "Bb2:8 D3+Bb3:8", lf: "5 4/1" },
        { chords: ["C"], rh: "G4+E5:2 Gb4+Eb5:2 F4+D5:2 E4_+C5_:2 E4+C5:8", rf: "1/5 1/4 1/4 1/4 1/4", lh: "C3:6 G3_+Bb3_:2 G3+Bb3:8", lf: "5 2/1 2/1" },
      ],
    },
    {
      id: 4,
      title: "4 · Una melodia sul turnaround",
      subtitle: "Swing feel, con acciaccature",
      focus: "Battute 13–16",
      tempo: 100,
      firstMeasure: 13,
      swing: true,
      tips: ["La♭ → La in acciaccatura (la terza bemolle che sale alla terza) sul Fa e sul Do, e di nuovo nella terzina della battuta 1.", "Le note legate attraversano il tempo forte: tienile senza ribatterle.", "Nell'esempio la melodia è senza accompagnamento: qui la sinistra è quella della parte 3."],
      measures: [
        { chords: ["F"], rh: "Ab4~A4:2 C5_:6 C5:4 [Ab4 A4 C5]:4", rf: "2 4 4 2 2 4", lh: "F2:8 A2+C3+F3:8", lf: "5 5/3/1" },
        { chords: ["Dm"], rh: "D5:2 C5:2 A4:2 F4_:2 F4:4 D4:2 C4:2", rf: "5 4 2 1 1 3 2", lh: "D2:8 D3+A3:8", lf: "5 5/1" },
        { chords: ["Bb"], rh: "D4:2 F4_:6 F4:2 F4:2 G4:2 F4:2", rf: "1 2 2 2 3 2", lh: "Bb2:8 D3+Bb3:8", lf: "5 4/1" },
        { chords: ["C"], rh: "Ab4~A4:2 C5:2 D5:2 G4_:2 G4:8", rf: "2 3 4 1 1", lh: "C3:6 G3_+Bb3_:2 G3+Bb3:8", lf: "5 2/1 2/1" },
      ],
    },
  ],
};
