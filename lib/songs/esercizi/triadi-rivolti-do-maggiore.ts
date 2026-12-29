import type { Part, Song } from "../../score";

// Trascrizione dello spartito visibile nel video fornito dall'utente.
// Ogni accordo occupa due battute: quattro terzine ascendenti e quattro discendenti.
const positions = [
  { chord: "C", name: "Do maggiore", notes: ["C4", "E4", "G4", "C5", "E5", "G5"], bass: "C2+C3" },
  { chord: "Dm", name: "Re minore", notes: ["D4", "F4", "A4", "D5", "F5", "A5"], bass: "D2+D3" },
  { chord: "Em", name: "Mi minore", notes: ["E4", "G4", "B4", "E5", "G5", "B5"], bass: "E2+E3" },
  { chord: "F", name: "Fa maggiore", notes: ["F4", "A4", "C5", "F5", "A5", "C6"], bass: "F2+F3" },
  { chord: "G", name: "Sol maggiore", notes: ["G4", "B4", "D5", "G5", "B5", "D6"], bass: "G2+G3" },
  { chord: "Am", name: "La minore", notes: ["A4", "C5", "E5", "A5", "C6", "E6"], bass: "A2+A3" },
  { chord: "Bdim", name: "Si diminuito", notes: ["B4", "D5", "F5", "B5", "D6", "F6"], bass: "B2+B3" },
  { chord: "C", name: "Do maggiore all'ottava", notes: ["C5", "E5", "G5", "C6", "E6", "G6"], bass: "C3+C4" },
];

const ascending = [[0, 1, 2], [1, 2, 3], [2, 3, 4], [3, 4, 5]];
const descending = [[5, 4, 3], [4, 3, 2], [3, 2, 1], [2, 1, 0]];
const phrase = (notes: string[], groups: number[][]) =>
  groups.map((group) => `[${group.map((i) => notes[i]).join(" ")}]:4`).join(" ");

const parts: Part[] = positions.map(({ chord, name, notes, bass }, i) => ({
  id: i + 1,
  title: `${i + 1} · ${name}`,
  subtitle: "Triade e rivolti in terzine: salita e discesa",
  focus: `Battute ${i * 2 + 1}–${i * 2 + 2}`,
  firstMeasure: i * 2 + 1,
  tempo: 110,
  tips: [
    "Ogni terzina occupa un movimento: suona tre note regolari per ogni battito del metronomo.",
    "La sinistra tiene l'ottava per tutta la battuta e la ribatte all'inizio della successiva: mignolo sulla nota bassa, pollice su quella alta (5–1).",
    "Diteggiatura proposta per la destra: 1–3–5 nella posizione fondamentale e nel secondo rivolto, 1–2–5 nel primo rivolto; in discesa si inverte l'ordine. Per Si diminuito si propone 1–3–5 anche nel primo rivolto.",
    "Sposta la mano tra una terzina e la successiva, senza tenere le note precedenti. Queste diteggiature sono suggerimenti per lo studio, non una verifica delle dita usate dalla pianista nel video.",
  ],
  measures: [
    { chords: [chord], rh: phrase(notes, ascending), rf: chord === "Bdim" ? "1 3 5 1 3 5 1 3 5 1 3 5" : "1 3 5 1 2 5 1 3 5 1 3 5", lh: `${bass}:16`, lf: "5/1" },
    { chords: [chord], rh: phrase(notes, descending), rf: chord === "Bdim" ? "5 3 1 5 3 1 5 3 1 5 3 1" : "5 3 1 5 3 1 5 2 1 5 3 1", lh: `${bass}:16`, lf: "5/1" },
  ],
}));

export const triadiRivoltiDoMaggiore: Song = {
  slug: "triadi-rivolti-do-maggiore",
  title: "Triadi e rivolti in Do maggiore",
  composer: "Esercizio",
  credit: "Dal video fornito · Piano Thy Nguyen · note dallo spartito nel video; diteggiatura sinistra 5–1, destra proposta per lo studio",
  collection: "esercizi",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: positions.map(({ chord }) => chord),
  links: [{ label: "Video originale · Piano Thy Nguyen", url: "/videos/triadi-rivolti-do-maggiore.mp4" }],
  fullTips: [
    "Le sette triadi della scala di Do maggiore: Do, Re minore, Mi minore, Fa, Sol, La minore e Si diminuito; il video termina con Do maggiore un'ottava sopra la posizione iniziale.",
    "Per ogni accordo, la destra arpeggia la posizione fondamentale, il primo rivolto, il secondo rivolto e la fondamentale all'ottava, poi ripercorre le posizioni in discesa. La sinistra sostiene la fondamentale in ottave.",
    "Trascrizione delle 16 battute mostrate nel video, in 4/4 e terzine di crome. Il tempo di 110 BPM è indicativo e regolabile per lo studio.",
  ],
  parts,
};
