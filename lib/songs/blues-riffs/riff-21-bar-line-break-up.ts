// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 21: Bar-Line Break-Up.
// Trascritto dal libro per uso personale. Note legate tra battute diverse: ribattute.
import type { Song } from "../../score";

export const r21_bar_line_break_up: Song = {
  slug: "riff-21-bar-line-break-up",
  title: "21 · Bar-Line Break-Up",
  composer: "Ed Baker",
  credit: "Esempio 21 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "G",
  baseKey: "G",
  swing: true,
  progression: ["C", "G"],
  fullTips: ["Dal libro: Nota come la frase attraversa la stanghetta: nella destra non si sente il tempo forte. Dopo aver imparato il lick, suona le note in tremolo («roll»). È il tipo di linea che piace a Johnny Johnson.", "La frase scavalca la stanghetta: il bicordo Sol/Si♭ alla fine della prima battuta è legato (nel libro) al primo della seconda; qui viene ribattuto.", "I bicordi con le barrette sul gambo sono in tremolo («roll»): alterna velocemente le due note. Il lettore lo suona così; prima impara il lick con i bicordi semplici."],
  parts: [
    {
      id: 1,
      title: "Il lick",
      subtitle: "Do → Sol",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Primo movimento: nel libro la croma Re/Fa è legata dentro la terzina; in swing equivale a tre semiminime in terzina (pausa, Re/Fa, Do/Mi).", "Battuta 2: Si♭ → Si (acciaccatura) sotto il Sol, poi il Sol col mignolo."],
      measures: [
        { chords: ["C"], rh: "[r Db6~D6+F6 C6+E6]:8 Bb5+D6*:2 D5:2 C5+A5:2 G4+Bb4*:2", rf: "3/5 2/4 3/5 1 2/5 2/4", lh: "C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2 C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["G"], rh: "G4+Bb4*:2 D4:2 C4+A4:4 Bb3~G3+B3:2 G4:2 r:4", rf: "2/4 1 2/5 1/2 5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
      ],
    },
  ],
};
