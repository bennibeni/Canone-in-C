import type { Measure, Part, Song } from "../score";

// Trascrizione dello spartito del video fornito: Sol maggiore, 3/4.
const bass: Record<string, string> = {
  G: "G2:4 B2:4 D3:4",
  D7: "D3:4 F#3:4 C4:4",
  C: "C3:4 E3:4 G3:4",
};
const bar = (chord: string, rh: string, rf: string, lh = bass[chord], lf = "5 3 1"): Measure => ({
  chords: [chord], rh, rf, lh, lf,
});
const first: Measure[] = [
  bar("G", "D5:6 B4:2 B4:4", "2 1 1"),
  bar("G", "D5:8 B4:2 D5:2", "2 1 2"),
  bar("G", "G5:4 F#5:6 E5:2", "5 4 3"),
  bar("D7", "E5:4 D5:4 A4:2 B4:2", "3 2 1 2"),
];
const second: Measure[] = [
  bar("D7", "C5:4 A4:4 A4:2 B4:2", "3 1 1 2"),
  bar("D7", "C5:4 r:4 A4:2 C5:2", "3 1 3"),
  bar("D7", "F#5:2 E5:2 D5:4 F#5:4", "5 4 3 5"),
  bar("G", "G5:8 G4:2 G4:2", "5 1 1"),
];
const third: Measure[] = [
  bar("C", "G5:8 E5:2 D5:2", "5 3 2"),
  bar("G", "D5:8 B4:2 G4:2", "5 3 1"),
  bar("Am", "C5:4 D5:4 E5:4", "2 3 4", "A2:4 B2:4 C3:4", "5 4 3"),
  bar("G", "B4:2 D5:6 G4:2 G4:2", "2 4 1 1"),
];
const fourth: Measure[] = [
  third[0], third[1],
  bar("D7", "[C5 D5 C5]:4 B4:4 A4:4", "3 4 3 2 1", "D2:4 E2:4 F#2:4", "5 4 3"),
  bar("G", "G4:12", "1"),
  bar("G", "r:12", "", "G3:12", "1"),
];
const section = (id: number, title: string, firstMeasure: number, measures: Measure[], tips: string[], pickup = false): Part => ({
  id, title, firstMeasure, measures, tips, pickup,
  subtitle: "Versione del video · melodia e arpeggi",
  focus: `Battute ${firstMeasure}–${firstMeasure + measures.length - (pickup ? 2 : 1)}`,
  tempo: 76,
});

export const ninnaNannaBrahmsSpartito: Song = {
  slug: "ninna-nanna-brahms-spartito",
  title: "Ninna nanna · Brahms (Lullaby)",
  composer: "Johannes Brahms",
  collection: "spartiti",
  credit: "Arrangiamento trascritto dallo spartito del video fornito · diteggiature completate e sigle armoniche proposte per lo studio",
  mode: "major", baseKey: "G", videoKey: "G", beats: 3,
  progression: ["G", "D7", "C", "Am"],
  links: [{ label: "Video originale · Lullaby — Johannes Brahms", url: "/videos/lullaby-brahms-tutorial.mp4" }],
  fullTips: [
    "Sol maggiore, in 3/4: il Fa è diesis. La destra canta la melodia mentre la sinistra suona tre note separate per battuta.",
    "Due Si4 di croma introducono il brano in levare. La sinistra entra soltanto nella prima battuta completa.",
    "Rispetta il ritmo puntato e le pause della melodia. La terzina verso la fine occupa un solo movimento.",
    "L'ultima battuta lascia la destra in pausa, mentre la sinistra tiene il Sol3 conclusivo, come nello spartito del video.",
    "Le diteggiature completano quelle visibili nella fonte e sono proposte per lo studio. Il tempo di 76 BPM è indicativo e regolabile.",
  ],
  parts: [
    section(1, "1 · Prima frase", 1, [
      { chords: [], duration: 4, rh: "B4:2 B4:2", rf: "1 1", lh: "r:4" },
      ...first,
    ], ["Nel levare usa il pollice sui due Si; il Re successivo è indicato con il secondo dito nella fonte.", "L'arpeggio iniziale Sol–Si–Re della sinistra usa 5–3–1."], true),
    section(2, "2 · Risposta", 5, second, ["La sinistra ripete Re–Fa diesis–Do per le prime tre battute.", "Nella seconda battuta la destra lascia un movimento di pausa: continua a contare mentre la sinistra suona." ]),
    section(3, "3 · Seconda frase", 9, third, ["Prepara il salto della destra al Sol5 e lascia cantare le note lunghe.", "Nella terza battuta il basso sale La–Si–Do, come scritto nel video." ]),
    section(4, "4 · Ripresa e conclusione", 13, fourth, ["Suona Do–Re–Do come terzina regolare, poi Si e La in semiminime.", "Tieni il Sol4 per tre tempi; poi lascia risuonare il Sol3 finale della sola sinistra." ]),
  ],
};
