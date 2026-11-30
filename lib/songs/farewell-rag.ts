// Farewell Rag (D. Bruce) — trascritto dallo spartito (una pagina), Do maggiore, 4/4, «Giocoso».
// Le note legate dentro la battuta sono unite (sincopi); tra battute diverse sono ribattute.
import type { Song } from "../score";

export const farewellRag: Song = {
  slug: "farewell-rag",
  title: "Farewell Rag",
  composer: "D. Bruce",
  collection: "boogies",
  credit: "Trascritto dallo spartito; diteggiature dello spartito dove indicate, le altre uniformate",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["G7", "G7", "C", "C", "G7", "G7", "C", "C"],
  progressionLabel: "il giro",
  fullTips: [
    "Tonalità: Do maggiore, 4/4, «Giocoso». Un piccolo ragtime: la sinistra fa il passo basso – accordo, la destra suona melodie cromatiche e sincopate.",
    "Struttura: due frasi di sei battute; la seconda sale all'acuto (Sol, Do, La) con le sincopi e chiude con Re7 – Sol7 – Do.",
    "Dinamiche dello spartito: f all'inizio, crescendo nelle battute 6 e 11, accordo finale accentato.",
  ],
  parts: [
    {
      id: 1,
      title: "Prima frase",
      subtitle: "Sol7 – Do",
      focus: "Battute 1–6",
      tempo: 100,
      firstMeasure: 1,
      tips: ["La sinistra è il passo del rag: basso – accordo – basso – accordo (Sol – Si/Re – Re – Si/Re su Sol7, Do – Mi/Sol – Sol – Mi/Sol su Do). Gli accordi sono brevi e leggeri.", "La destra apre con l'arpeggio Fa – Sol – Si – Re (dita 1-2-4 come sullo spartito). Poi il ricamo cromatico Do♯ – Re e Re♯ – Mi: entra sempre dopo una pausa di croma, in levare, e qui sta il carattere sincopato del rag."],
      measures: [
      { chords: ["G7"], rh: "F4:2 G4:2 B4:2 D5:10", rf: "1 2 4 5", lh: "G3:4 B3+D4:4 D3:4 B3+D4:4", lf: "5 2/1 5 2/1" },
      { chords: ["G7"], rh: "r:2 C#5:2 D5:2 C#5:2 D5:2 C#5:2 D5:2 G4:2", rf: "3 4 3 4 3 4 1", lh: "G3:4 B3+D4:4 D3:4 B3+D4:4", lf: "5 2/1 5 2/1" },
      { chords: ["C"], rh: "D#5:2 E5:2 C5:2 G4:10", rf: "3 4 2 1", lh: "C3:4 E3+G3:4 G2:4 E3+G3:4", lf: "5 3/1 5 3/1" },
      { chords: ["C"], rh: "r:2 D#5:2 E5:2 G4:2 D#5:2 E5:2 G4:2 D#5:2", rf: "3 4 1 3 4 1 3", lh: "C3:4 E3+G3:4 G2:4 E3+G3:4", lf: "5 3/1 5 3/1" },
      { chords: ["G7"], rh: "E5:2 F5:2 D5:2 G4:10", rf: "4 5 3 1", lh: "D3:4 F3+G3:4 G2:4 F3+G3:4", lf: "5 2/1 5 2/1" },
      { chords: ["G7"], rh: "r:2 E5:2 F5:2 G4:2 E5:2 F5:2 G4:2 F5:2", rf: "3 4 1 3 4 1 4", lh: "D3:4 F3+G3:4 G2:4 F3+G3:4", lf: "5 2/1 5 2/1" },
      ],
    },
    {
      id: 2,
      title: "Seconda frase e chiusura",
      subtitle: "Do – Fa – Re7 – Sol7 – Do",
      focus: "Battute 7–12",
      tempo: 100,
      firstMeasure: 7,
      tips: ["Battute 8–10: le note legate a cavallo del movimento (Sol – Sol, Mi – Mi, Do – Do) sono la sincope tipica del ragtime: suona la nota in levare e tienila, non ribatterla. Dita 3 e 2 sullo spartito.", "Battuta 11: Re7 – Sol7 con la sinistra a note lunghe (Re – Do, poi Fa – Sol con le dita 4-3). Chiusura giocosa: Do staccato, pausa, accordo Mi – Sol – Do accentato, con la sinistra che scende Do – Sol – Do."],
      measures: [
      { chords: ["C"], rh: "G5:2 D#5:2 E5:2 G5:10", rf: "5 2 3 5", lh: "C3:4 E3+G3:4 G2:4 E3+G3:4", lf: "5 3/1 5 3/1" },
      { chords: ["C"], rh: "C6:2 G5:4 E5:4 C5:6", rf: "5 3 2 1", lh: "C3:4 E3+G3:4 C3:4 E3+G3:4", lf: "5 3/1 5 3/1" },
      { chords: ["F"], rh: "A5:2 F5:4 C5:4 A4:6", rf: "5 4 2 1", lh: "F3:4 A3+C4:4 F3:4 A3+C4:4", lf: "5 2/1 5 2/1" },
      { chords: ["C"], rh: "G5:2 E5:4 C5:4 G4:4 F4:2", rf: "5 3 2 1 2", lh: "E3+G3+C4:16", lf: "5/3/1" },
      { chords: ["D7", "G7"], rh: "F#4:2 A4:2 C5:2 D5:4 E5:2 D5:4", rf: "3 1 2 3 4 3", lh: "D3+C4:8 F3+G3:8", lf: "5/1 4/3" },
      { chords: ["C"], rh: "C5:4 r:4 E5+G5+C6:4 r:4", rf: "1 1/3/5", lh: "C4:4 G3:4 C3:4 r:4", lf: "1 2 5" },
      ],
    },
  ],
};
