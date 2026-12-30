// «Let It Be» (Lennon/McCartney) sul giro Do – Sol – Lam – Fa di «4 Chords».
// Melodia e accordi dal precedente spartito (lib/songs/let-it-be-lead-sheet.ts), battuta per battuta:
// levare, strofa, ritornello con i due finali già sviluppati e chiusura strumentale.
import { fourChordSong } from "./build";
import { letItBeLeadSheet } from "../let-it-be-lead-sheet";

const source = letItBeLeadSheet.parts.flatMap((p) => p.measures);

// diteggiatura della destra, una stringa per battuta (le pause non contano)
const RF = [
  "3 3",
  "3 3 4 1",
  "1 1 4 5",
  "4 5 5 4",
  "4 3 3",
  "4 4 5 4",
  "4 3 4 3",
  "3 2",
  "1",
  "1 1 2 4",
  "1 1 4 5",
  "4 5 5 4",
  "4 3 3",
  "4 4 5 4",
  "4 3 4 3",
  "3 2",
  "4 3",
  "1 3 5",
  "5 4 4",
  "3 2 1 3 2",
  "4",
  "4 4 5 4",
  "4 3 4 3",
  "3 2",
  "1",
  "3 3 4 1",
  "1 1 4 5",
  "4 5 5 4",
  "4 3 3",
  "4 4 5 4",
  "4 3 4 3",
  "3 2",
  "1",
  "1 1 2 4",
  "1 1 4 5",
  "4 5 5 4",
  "4 3 3",
  "4 4 5 4",
  "4 3 4 3",
  "3 2",
  "4 3",
  "1 3 5",
  "5 4 4",
  "3 2 1 3 2",
  "4",
  "4 4 5 4",
  "4 3 4 3",
  "3 2",
  "",
  "5 4 3",
  "2 1 3",
  "2 1",
  "1",
];

export const letItBe4 = fourChordSong({
  slug: "4cs-let-it-be",
  title: "Let It Be",
  composer: "John Lennon / Paul McCartney",
  credit: "Melodia e accordi dal precedente spartito; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 76,
  style: "ballata",
  pickup: true,
  // il levare resta senza accordo: la sinistra entra alla battuta 1
  bars: source.map((m, i) => (i === 0 ? [] : m.chords)),
  melody: source.map((m, i) => ({ rh: m.rh, rf: RF[i] ?? "" })),
  tips: [
    "Strofa sul giro Do – Sol – Lam – Fa, un accordo per battuta; nel ritornello compaiono Lam – Sol – Fa – Do.",
    "Il brano è già sviluppato per intero: strofa, ritornello con il primo finale, ripresa e ritornello con il secondo finale, poi quattro battute strumentali.",
    "La melodia deriva dal precedente spartito ed è indipendente dalla nuova versione video in «Dagli spartiti».",
  ],
});
