import type { Measure, Part, Song } from "../score";

const bar = (chords: string[], rh: string): Measure => ({ chords, rh, lh: "r:16" });

// Immagine 1: levare e bb. 1–12; immagine 2: bb. 13–24,
// finali alternativi e quattro battute strumentali.
const verse: Measure[] = [
  bar(["C"], "G4:4 G4:4 A4:4 E4:4"),
  bar(["G"], "G4:4 G4:4 C5:4 D5:4"),
  bar(["Am"], "D5:4 E5:4 E5:4 D5:4"),
  bar(["F"], "D5:4 C5:4 C5:8"),
  bar(["C"], "E5:4 E5:4 F5:4 E5:4"),
  bar(["G"], "E5:4 D5:8 E5:2 D5:2"),
  bar(["F"], "D5:4 C5:12"),
  bar(["C"], "r:8 r:4 G4:4"),
];

const secondVerse: Measure[] = [
  bar(["C"], "G4:4 G4:4 A4:4 C5:4"),
  bar(["G"], "G4:4 G4:4 C5:4 D5:4"),
  bar(["Am"], "D5:4 E5:4 E5:4 D5:4"),
  bar(["F"], "D5:4 C5:4 C5:8"),
  bar(["C"], "E5:4 E5:4 F5:4 E5:4"),
  bar(["G"], "E5:4 D5:8 E5:2 D5:2"),
  bar(["F"], "D5:4 C5:12"),
  bar(["C", "G"], "r:8 E5:4 D5:4"),
];

const chorus: Measure[] = [
  bar(["Am"], "C5:8 E5:4 G5:4"),
  bar(["G"], "A5:8 G5:4 G5:4"),
  bar(["F"], "E5:2 D5:2 C5:4 A4:4 G4:4"),
  bar(["C"], "E5:16"),
  bar(["C"], "E5:4 E5:4 F5:4 E5:4"),
  bar(["G"], "E5:4 D5:8 E5:2 D5:2"),
  bar(["F"], "D5:4 C5:12"),
];

function section(id: number, title: string, firstMeasure: number, measures: Measure[], tips: string[], pickup = false): Part {
  return {
    id, title, firstMeasure, measures, tips, pickup,
    subtitle: "Melodia e accordi dello spartito",
    focus: `Battute ${firstMeasure}–${firstMeasure + measures.length - (pickup ? 2 : 1)}`,
    tempo: 76,
  };
}

// Fonte precedente conservata per gli accompagnamenti di «4 Chords Songs».
// Non è registrata come voce separata nel menu.
export const letItBeLeadSheet: Song = {
  slug: "let-it-be-spartito",
  title: "Let It Be (spartito)",
  composer: "John Lennon / Paul McCartney",
  collection: "spartiti",
  credit: "Trascritto dalle due immagini fornite: melodia e sigle originali, senza accompagnamento o diteggiature aggiunti. Ritornello di ripetizione e finali alternativi sviluppati in sequenza. Tempo di studio indicativo.",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  beats: 4,
  progression: ["C", "G", "Am", "F"],
  progressionLabel: "gli accordi principali",
  fullTips: [
    "La destra suona la melodia; la sinistra rimane in pausa, come nella fonte.",
    "Il levare contiene due Sol4 di croma. Nell'app tre movimenti di pausa precedono l'attacco per completare la griglia in 4/4.",
    "La ripetizione è già sviluppata: prima esecuzione con finale 1, seconda esecuzione con finale 2, poi la sezione strumentale.",
    "Il Sol4 finale ha una corona: lascialo risuonare. Una pausa conclusiva completa la griglia dell'ultima battuta.",
  ],
  parts: [
    section(1, "Prima strofa", 1, [bar(["C"], "r:12 G4:2 G4:2"), ...verse], [
      "Due Sol4 in levare preparano la prima strofa.",
      "Dopo la prima risposta, rispetta tre movimenti di pausa e suona il Sol4 che prepara la frase successiva.",
    ], true),
    section(2, "Seconda frase", 9, secondVerse, [
      "La frase riparte dal Sol4 e arriva al Do5.",
      "La battuta conclusiva introduce il ritornello con Mi5 e Re5.",
    ]),
    section(3, "Ritornello — finale 1", 17, [...chorus, bar(["C"], "r:8 r:4 G4:4")], [
      "La melodia sale al La5 e poi scende fino al Sol4.",
      "Il primo finale prepara il ritorno alla strofa con un Sol4 sul quarto movimento.",
    ]),
    section(4, "Ripresa — prima strofa", 25, verse, ["Ripeti la prima strofa, senza il levare iniziale."]),
    section(5, "Ripresa — seconda frase", 33, secondVerse, ["Mantieni lo stesso tempo della prima esecuzione."]),
    section(6, "Ritornello — finale 2", 41, [...chorus, bar(["C"], "r:16")], [
      "Il secondo finale è una battuta intera di pausa, prima della parte strumentale.",
    ]),
    section(7, "Finale strumentale", 49, [
      bar(["F"], "A5:8 G5:4 F5:4"),
      bar(["C"], "E5:8 D5:4 C5:4"),
      bar(["G", "F"], "B4:8 A4:8"),
      bar(["C"], "G4:12 r:4"),
    ], ["Scendi dal La5 al Sol4 conclusivo, indicato con una corona nella fonte."]),
  ],
};
