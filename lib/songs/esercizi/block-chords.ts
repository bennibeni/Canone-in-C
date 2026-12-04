// «Block chords»: la stessa frase armonizzata a mani bloccate (4 voci strette + melodia raddoppiata) e in drop 2,
// dagli esempi forniti da Ben. Diteggiature proposte.
import type { Song } from "../../score";

export const blockChords: Song = {
  slug: "block-chords",
  title: "Block chords",
  composer: "Esercizio",
  credit: "Dagli esempi forniti; le diteggiature sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C6", "D7", "G7", "A7"],
  fullTips: [
    "Block chords: ogni nota della melodia è armonizzata con un accordo completo che si muove parallelo alla melodia.",
    "Parte 1: quattro voci strette nella destra e melodia raddoppiata dalla sinistra (locked hands). Parte 2: lo stesso in drop 2.",
    "Le note di passaggio si armonizzano con accordi diminuiti: tra due accordi «stabili» il diminuito crea movimento.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Mani bloccate (4 voci strette)",
      subtitle: "La sinistra raddoppia la melodia un'ottava sotto",
      focus: "Battute 1–4",
      tempo: 90,
      firstMeasure: 1,
      swing: true,
      tips: ["«Locked hands» (stile George Shearing): la destra suona un accordo a quattro voci in posizione stretta con la melodia in cima, la sinistra raddoppia la melodia un'ottava sotto.", "Sulle note della melodia che appartengono all'accordo si usa l'accordo stesso (Do6, Re7, Sol7…); sulle note di passaggio un accordo diminuito (Re°7, Mi♭°7, Do°7).", "Le due mani si muovono insieme, come un'unica sezione di fiati: tieni il polso morbido e lega la melodia con il 5 della destra."],
      measures: [
        { chords: ["C6", "D\u00b07", "Cmaj7", "G6", "C6"], rh: "r:4 E3+G3+A3+C4:2 F3+Ab3+B3+D4:2 G3+B3+C4+E4:2 B3+D4+E4+G4:2 C4+E4+G4+A4:2 E4+G4+A4+C5:2", rf: "1/2/3/5 1/2/3/5 1/2/3/5 1/2/3/5 1/2/3/5 1/2/3/5", lh: "r:4 C3:2 D3:2 E3:2 G3:2 A3:2 C4:2", lf: "5 4 3 2 1 3" },
        { chords: ["D7", "Eb\u00b07", "D\u00b07"], rh: "F#4+A4+C5+D5:2 F#4_+A4_+C5_+D5_:2 F#4+A4+C5+D5:2 Eb4+Gb4+A4+C5:2 D4+F4+Ab4+B4:8", rf: "1/2/3/5 1/2/3/5 1/2/3/5 1/2/3/5 1/2/3/5", lh: "D4:2 D4_:2 D4:2 C4:2 B3:8", lf: "2 2 2 3 4" },
        { chords: ["C6", "C\u00b07"], rh: "E4+G4+A4+C5:2 E4_+G4_+A4_+C5_:2 E4+G4+A4+C5:2 D4+F4+G4+B4:2 C4+Eb4+Gb4+A4:8", rf: "1/2/3/5 1/2/3/5 1/2/3/5 1/2/3/5 1/2/3/5", lh: "C4:2 C4_:2 C4:2 B3:2 A3:8", lf: "2 2 2 3 4" },
        { chords: ["G7", "A7"], rh: "D4+F4+G4+B4:2 D4_+F4_+G4_+B4_:2 D4+F4+G4+B4:2 B3+D4+F4+A4:2 A3+C#4+E4+G4:8", rf: "1/2/3/5 1/2/3/5 1/2/3/5 1/2/3/5 1/2/3/5", lh: "B3:2 B3_:2 B3:2 A3:2 G3:8", lf: "2 2 2 3 4" },
      ],
    },
    {
      id: 2,
      title: "2 · Drop 2",
      subtitle: "La seconda voce dall'alto scende di un'ottava",
      focus: "Battute 5–8",
      tempo: 90,
      firstMeasure: 5,
      swing: true,
      tips: ["Stessi accordi della parte 1, ma la seconda nota dall'alto viene abbassata di un'ottava e passa alla sinistra (drop 2).", "Il voicing diventa più aperto e pieno; la destra suona tre note con la melodia in cima.", "Confronta le due parti battuta per battuta: le note sono le stesse, cambia solo la disposizione."],
      measures: [
        { chords: ["C6", "D\u00b07", "Cmaj7", "G6", "C6"], rh: "r:4 E3+G3+C4:2 F3+Ab3+D4:2 G3+B3+E4:2 B3+D4+G4:2 C4+E4+A4:2 E4+G4+C5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/2/5 1/2/5", lh: "r:4 A2:2 B2:2 C3:2 E3:2 G3:2 A3:2", lf: "5 4 3 2 1 2" },
        { chords: ["D7", "Eb\u00b07", "D\u00b07"], rh: "F#4+A4+D5:2 F#4_+A4_+D5_:2 F#4+A4+D5:2 Eb4+Gb4+C5:2 D4+F4+B4:8", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/2/5", lh: "C4:2 C4_:2 C4:2 A3:2 G#3:8", lf: "1 1 1 2 3" },
        { chords: ["C6", "C\u00b07"], rh: "E4+G4+C5:2 E4_+G4_+C5_:2 E4+G4+C5:2 D4+F4+B4:2 C4+Eb4+A4:8", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/2/5", lh: "A3:2 A3_:2 A3:2 G3:2 Gb3:8", lf: "1 1 1 2 3" },
        { chords: ["G7", "A7"], rh: "D4+F4+B4:2 D4_+F4_+B4_:2 D4+F4+B4:2 B3+D4+A4:2 A3+C#4+G4:8", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/2/5", lh: "G3:2 G3_:2 G3:2 F3:2 E3:8", lf: "1 1 1 2 3" },
      ],
    },
  ],
};
