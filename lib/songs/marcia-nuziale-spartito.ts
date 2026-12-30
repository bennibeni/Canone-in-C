import type { Measure, Part, Song } from "../score";

// Coro nuziale: note e accompagnamento dallo spartito nel video fornito.
// Diteggiature completate e sigle armoniche proposte per lo studio.
const cBass = "C3:4 E3+G3:4 C3:4 E3+G3:4";
const gAmBass = "G2:4 B2+D3:4 A2:4 C3+E3:4";
const cFbass = "C3:4 E3+G3:4 F2:4 A2+C3:4";
const fingers = "5 3/1 5 3/1";
const bar = (chords: string[], rh: string, rf: string, lh: string, lf = fingers): Measure => ({ chords, rh, rf, lh, lf });
const opening = (): Measure[] => [
  bar(["C"], "G4:4 C5:3 C5:1 C5:8", "1 4 4 4", cBass),
  bar(["G", "Am"], "G4:4 D5:3 B4:1 C5:8", "1 5 3 4", gAmBass),
  bar(["C", "F"], "G4:4 C5:3 F5:1 F5:4 E5:3 D5:1", "1 2 5 5 4 3", cFbass),
];
const answer = (): Measure[] => [
  bar(["F#dim", "G"], "C5:4 B4:3 C5:1 D5:8", "3 2 3 4", "F#2:4 A2+C3:4 G2:4 B2+D3:4"),
  opening()[0],
  opening()[1],
];
const highPhrase = (second = false): Measure => bar(
  second ? ["C", "Am"] : ["C"],
  "G4:4 C5:3 E5:1 G5:4 E5:3 C5:1", "1 2 3 5 3 2",
  second ? "C3:4 E3+G3:4 A2:4 C3+E3:4" : cBass,
);
const firstEnding = (): Measure[] => [
  highPhrase(),
  { ...bar(["F", "G", "C"], "A4:4 D5:3 E5:1 C5:8", "1 4 5 3",
    "F2+A2+C3:4 G2+B2+D3:4 C3+E3+G3:8", "5/3/1 5/3/1 5/3/1"), chordOffsets: [0, 4, 8] },
];
const secondEnding = (): Measure[] => [
  highPhrase(true),
  bar(["F", "G"], "A5:8 G5:2 F5:2 E5:3 D5:1", "5 4 3 2 1",
    "F2:4 A2+C3:4 G2:4 B2+D3:4"),
  bar(["C"], "C5:16", "1", "C3:4 E3+G3:4 C3:8", "5 3/1 5"),
];
const section = (id: number, title: string, firstMeasure: number, measures: Measure[], tips: string[]): Part => ({
  id, title, firstMeasure, measures, tips, tempo: 66,
  subtitle: "Versione del video · melodia e accompagnamento",
  focus: `Battute ${firstMeasure}–${firstMeasure + measures.length - 1}`,
});

export const marciaNuzialeSpartito: Song = {
  slug: "marcia-nuziale-spartito",
  title: "Marcia nuziale · Coro nuziale",
  composer: "Richard Wagner · Lohengrin",
  collection: "spartiti",
  credit: "Arrangiamento semplificato trascritto dal video fornito; diteggiature completate e sigle armoniche proposte",
  mode: "major", baseKey: "C", videoKey: "C", beats: 4,
  progression: ["C", "G", "Am", "F", "F#dim"],
  links: [{ label: "Video originale · Marcia nuziale", url: "/videos/marcia-nuziale.mp4" }],
  fullTips: [
    "Coro nuziale dal Lohengrin di Richard Wagner, in una versione semplificata in Do maggiore e in 4/4.",
    "La destra suona il tema; la sinistra alterna una nota di basso e un bicordo in semiminime. Mantieni regolari i quattro movimenti anche sotto le note lunghe della melodia.",
    "Il ritmo caratteristico è croma puntata più semicroma: la prima nota dura tre volte la seconda.",
    "La ripetizione è sviluppata: prima esecuzione con il primo finale, poi ripresa con il secondo finale e la chiusura del video.",
    "Le diteggiature completano quelle visibili nello spartito e sono proposte per lo studio; il tempo di 66 BPM è indicativo e regolabile.",
  ],
  parts: [
    section(1, "1 · Tema iniziale", 1, opening(), ["Il Sol4 iniziale si suona con il pollice, il Do5 con il quarto dito, come indicato nello spartito."]),
    section(2, "2 · Risposta", 4, answer(), ["Prepara il Fa diesis al basso nella prima battuta; la melodia riprende poi il tema iniziale."]),
    section(3, "3 · Primo finale", 7, firstEnding(), ["La destra sale al Sol5. Nell'ultima battuta la sinistra passa dagli accordi di Fa e Sol a Do."]),
    section(4, "4 · Ripresa del tema", 9, opening(), ["Ripeti il tema mantenendo lo stesso ritmo puntato."]),
    section(5, "5 · Ripresa della risposta", 12, answer(), ["Mantieni la sinistra regolare mentre la destra tiene le minime."]),
    section(6, "6 · Secondo finale e chiusura", 15, secondEnding(), ["Prepara lo spostamento dal Do5 al La5. Scendi poi al Do5 finale e tienilo per quattro movimenti."]),
  ],
};
