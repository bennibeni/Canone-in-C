import type { Measure, Song } from "../score";

// Note, durate e rivolti dallo spartito del video fornito dall'utente.
// Le diteggiature sono proposte per lo studio, non trascritte dalle mani.
const voicings: Record<string, [string, string]> = {
  Em: ["E3+G3+B3", "5/3/1"],
  "G/D": ["D3+G3+B3", "5/2/1"],
  D: ["D3+F#3+A3", "5/3/1"],
  "Bm/D": ["D3+F#3+B3", "5/3/1"],
  "Am/C": ["C3+E3+A3", "5/3/1"],
  "B/D#": ["D#3+F#3+B3", "5/3/1"],
  B: ["B2+D#3+F#3", "5/3/1"],
};
const bar = (chord: string, rh: string, rf: string, final = false): Measure => ({
  chords: [chord], rh, rf,
  lh: final ? `${voicings[chord][0]}:8 r:4` : `${voicings[chord][0]}:12`,
  lf: voicings[chord][1],
});

const opening = () => [
  bar("Em", "G4:8 A4:4", "2 3"),
  bar("G/D", "B4:6 C5:2 B4:4", "4 5 4"),
  bar("D", "A4:8 F#4:4", "4 2"),
  bar("Bm/D", "D4:6 E4:2 F#4:4", "1 2 3"),
];
const firstEnding = (returnNote: boolean) => [
  bar("Em", "G4:8 E4:4", "4 2"),
  bar("Am/C", "E4:6 D#4:2 E4:4", "2 1 2"),
  bar("B/D#", "F#4:8 D#4:4", "3 2"),
  bar("B", returnNote ? "B3:8 E4:4" : "B3:12", returnNote ? "1 2" : "1"),
];
const cadence = (final: boolean) => [
  bar("Em", "G4:6 F#4:2 E4:4", "4 3 2"),
  bar("B/D#", "D#4:6 C#4:2 D#4:4", "3 2 3"),
  bar("Em", final ? "E4:12" : "E4:8 E4:4", final ? "1" : "1 1"),
  bar("Em", final ? "E4:8 r:4" : "E4:12", "1", final),
];
const refrainOpening = () => [
  bar("G/D", "D5:12", "5"),
  bar("G/D", "D5:6 C#5:2 B4:4", "5 4 3"),
  bar("D", "A4:8 F#4:4", "4 2"),
  bar("Bm/D", "D4:6 E4:2 F#4:4", "1 2 3"),
];

export const greensleevesSpartito: Song = {
  slug: "greensleeves-spartito",
  title: "Greensleeves",
  composer: "Tradizionale inglese",
  collection: "spartiti",
  credit: "Trascrizione dello spartito nel video fornito · Piano Thy Nguyen · diteggiature proposte per lo studio",
  mode: "minor",
  baseKey: "G",
  videoKey: "G",
  beats: 3,
  progression: ["Em", "G/D", "D", "Bm/D", "Am/C", "B/D#", "B"],
  links: [{ label: "Video originale · Piano Thy Nguyen", url: "/videos/greensleeves-lead-sheet.mp4" }],
  fullTips: [
    "Mi minore, in 3/4: melodia alla destra e accordi tenuti alla sinistra, con i rivolti scritti nel video.",
    "La prima battuta contiene due tempi di pausa e il Mi di ingresso sul terzo tempo, come nello spartito. Mantieni il ritmo puntato: una semiminima puntata, una croma e una semiminima.",
    "Il Re diesis prepara il ritorno a Mi; il Do diesis compare nei passaggi melodici indicati. Tutte le alterazioni sono riportate esplicitamente.",
    "Le diteggiature sono suggerimenti per lo studio. Il tempo di 100 BPM è indicativo e regolabile.",
  ],
  parts: [
    {
      id: 1, title: "A · Prima frase", subtitle: "Ingresso e prima risposta",
      focus: "Battute 1–9", firstMeasure: 1, tempo: 100,
      tips: ["Conta due tempi di pausa prima del Mi iniziale.", "Tieni ogni accordo della sinistra per tre movimenti; la melodia resta in primo piano."],
      measures: [{ chords: [], rh: "r:8 E4:4", rf: "1", lh: "r:12" }, ...opening(), ...firstEnding(true)],
    },
    {
      id: 2, title: "A · Seconda frase", subtitle: "Ripresa e cadenza in Mi minore",
      focus: "Battute 10–17", firstMeasure: 10, tempo: 100,
      tips: ["La frase iniziale ritorna, ma cambia la conclusione.", "Prepara lo spostamento della destra verso il Re acuto della parte successiva."],
      measures: [...opening(), ...cadence(false)],
    },
    {
      id: 3, title: "B · Prima frase", subtitle: "La melodia sale al Re acuto",
      focus: "Battute 18–25", firstMeasure: 18, tempo: 100,
      tips: ["Il Re5 dura tutti e tre i movimenti.", "Nella battuta successiva il Do è diesis: poi scendi al Si."],
      measures: [...refrainOpening(), ...firstEnding(false)],
    },
    {
      id: 4, title: "B · Finale", subtitle: "Ripresa del tema e chiusura",
      focus: "Battute 26–33", firstMeasure: 26, tempo: 100,
      tips: ["Riprendi il Re5 con il mignolo.", "Nell'ultima battuta entrambe le mani suonano per due tempi e lasciano una pausa sul terzo."],
      measures: [...refrainOpening(), ...cadence(true)],
    },
  ],
};
