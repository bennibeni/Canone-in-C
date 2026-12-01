// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 4: 12-Bar Blues.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r04_12_bar_blues: Song = {
  slug: "riff-04-12-bar-blues",
  title: "4 · 12-Bar Blues",
  composer: "Ed Baker",
  credit: "Esempio 4 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "F", "C", "C", "F", "F", "C", "C", "G", "F", "C", "G"],
  fullTips: ["Dal libro: Un arrangiamento comune del blues di 12 battute. La disposizione dell'accordo è divisa tra le due mani; il movimento è nelle voci interne. Va studiato sia con le terzine (swing) sia con le crome dritte. Il secondo e il quarto accordo di ogni battuta sono una sospensione piena. Battuta 1: Do, Fa/Do, Do7, Fa/Do.", "Il giro di blues di 12 battute nella forma più comune. L'accordo è diviso tra le mani: la sinistra fa basso e quinta, la destra ottava e terza; si muovono le voci interne.", "In ogni battuta: accordo, sospensione piena, accordo di settima, sospensione piena (battuta 1: Do, Fa/Do, Do7, Fa/Do).", "Il libro chiede di studiarlo sia con lo swing (terzine, «Triplet feel») sia con le crome dritte: prova l'opzione «Swing» accesa e spenta."],
  parts: [
    {
      id: 1,
      title: "Il giro",
      subtitle: "Do – Fa – Do – Sol",
      focus: "Battute 1–12",
      tempo: 88,
      firstMeasure: 1,
      tips: ["Il pollice destro tiene il basso dell'accordo (Do, Fa, Sol) e il mignolo l'ottava; si muovono solo il 2 e il 3 nel mezzo.", "Lo spartito ha il ritornello: alla fine riparti da capo (opzione «Ripeti»)."],
      measures: [
        { chords: ["C"], rh: "C4+E4+C5:2 C4+E4+C5:2 C4+F4+C5:2 C4+F4+C5:2 C4+G4+C5:2 C4+G4+C5:2 C4+F4+C5:2 C4+F4+C5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+Bb3:2 C3+Bb3:2 C3+A3:2 C3+A3:2", lf: "5/2 5/2 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["F"], rh: "F4+A4+F5:2 F4+A4+F5:2 F4+Bb4+F5:2 F4+Bb4+F5:2 F4+C5+F5:2 F4+C5+F5:2 F4+Bb4+F5:2 F4+Bb4+F5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C"], rh: "C4+E4+C5:2 C4+E4+C5:2 C4+F4+C5:2 C4+F4+C5:2 C4+G4+C5:2 C4+G4+C5:2 C4+F4+C5:2 C4+F4+C5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+Bb3:2 C3+Bb3:2 C3+A3:2 C3+A3:2", lf: "5/2 5/2 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C"], rh: "C4+E4+C5:2 C4+E4+C5:2 C4+F4+C5:2 C4+F4+C5:2 C4+G4+C5:2 C4+G4+C5:2 C4+F4+C5:2 C4+F4+C5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+Bb3:2 C3+Bb3:2 C3+A3:2 C3+A3:2", lf: "5/2 5/2 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["F"], rh: "F4+A4+F5:2 F4+A4+F5:2 F4+Bb4+F5:2 F4+Bb4+F5:2 F4+C5+F5:2 F4+C5+F5:2 F4+Bb4+F5:2 F4+Bb4+F5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["F"], rh: "F4+A4+F5:2 F4+A4+F5:2 F4+Bb4+F5:2 F4+Bb4+F5:2 F4+C5+F5:2 F4+C5+F5:2 F4+Bb4+F5:2 F4+Bb4+F5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C"], rh: "C4+E4+C5:2 C4+E4+C5:2 C4+F4+C5:2 C4+F4+C5:2 C4+G4+C5:2 C4+G4+C5:2 C4+F4+C5:2 C4+F4+C5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+Bb3:2 C3+Bb3:2 C3+A3:2 C3+A3:2", lf: "5/2 5/2 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C"], rh: "C4+E4+C5:2 C4+E4+C5:2 C4+F4+C5:2 C4+F4+C5:2 C4+G4+C5:2 C4+G4+C5:2 C4+F4+C5:2 C4+F4+C5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+Bb3:2 C3+Bb3:2 C3+A3:2 C3+A3:2", lf: "5/2 5/2 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G"], rh: "G4+B4+G5:2 G4+B4+G5:2 G4+C5+G5:2 G4+C5+G5:2 G4+D5+G5:2 G4+D5+G5:2 G4+C5+G5:2 G4+C5+G5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+F3:2 G2+F3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["F"], rh: "F4+A4+F5:2 F4+A4+F5:2 F4+Bb4+F5:2 F4+Bb4+F5:2 F4+C5+F5:2 F4+C5+F5:2 F4+Bb4+F5:2 F4+Bb4+F5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["C"], rh: "C4+E4+C5:2 C4+E4+C5:2 C4+F4+C5:2 C4+F4+C5:2 C4+G4+C5:2 C4+G4+C5:2 C4+F4+C5:2 C4+F4+C5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+Bb3:2 C3+Bb3:2 C3+A3:2 C3+A3:2", lf: "5/2 5/2 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G"], rh: "G4+B4+G5:2 G4+B4+G5:2 G4+C5+G5:2 G4+C5+G5:2 G4+D5+G5:2 G4+D5+G5:2 G4+C5+G5:2 G4+C5+G5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+F3:2 G2+F3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
      ],
    },
  ],
};
