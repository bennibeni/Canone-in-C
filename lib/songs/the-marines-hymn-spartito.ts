import type { Measure, Part, Song } from "../score";

// Note, accordi e forma dallo spartito del video fornito dall'utente.
const tonic = "G3+B3+D4";
const dominant = "F#3+C4+D4";
const subdominant = "G3+C4+E4";
const pickup = (second = false): Measure => ({
  chords: [], duration: 4,
  rh: second ? "G5:2 F#5:2" : "G4:2 B4:2",
  rf: second ? "5 4" : "1 3", lh: "r:4",
});
const alternating = (rh: string, rf: string): Measure => ({
  chords: ["G", "D7/F#"], rh, rf,
  lh: `${tonic}:8 ${dominant}:8`, lf: "5/3/1 5/2/1",
});
const heldTonic = (rh: string, rf: string): Measure => ({
  chords: ["G"], rh, rf,
  lh: `${tonic}:12 r:4`, lf: "5/3/1",
});
const finish = (rh: string, rf: string): Measure => ({
  chords: ["G"], duration: 12, rh, rf,
  lh: `${tonic}:4 ${tonic}:4 ${tonic}:4`, lf: "5/3/1 5/3/1 5/3/1",
});
const theme = (): Measure[] => [
  pickup(),
  alternating("D5:4 D5:4 D5:4 D5:4", "5 4 3 2"),
  heldTonic("D5:6 G5:2 D5:4 B4:2 C5:2", "1 4 1 3 4"),
  alternating("D5:4 D5:4 C5:2 A4:6", "5 5 4 2"),
  finish("G4:12", "1"),
];
const middle = (): Measure[] => [
  pickup(true),
  { chords: ["C/G"], rh: "E5:4 C5:4 E5:4 C5:4", rf: "3 1 3 1", lh: `${subdominant}:8 ${subdominant}:8`, lf: "5/2/1 5/2/1" },
  heldTonic("D5:6 E5:2 D5:4 G5:2 F#5:2", "2 3 2 5 4"),
  { chords: ["C/G"], rh: "E5:4 C5:4 E5:2 G5:6", rf: "3 1 3 5", lh: `${subdominant}:8 ${subdominant}:8`, lf: "5/2/1 5/2/1" },
  finish("D5:12", "2"),
];
const section = (id: number, title: string, firstMeasure: number, measures: Measure[], tips: string[]): Part => ({
  id, title, firstMeasure, measures, tips, pickup: true, tempo: 60,
  subtitle: "Versione del video · entrambe le mani",
  focus: `Battute ${firstMeasure}–${firstMeasure + 3}`,
});

export const theMarinesHymnSpartito: Song = {
  slug: "the-marines-hymn-spartito",
  title: "The Marines’ Hymn",
  composer: "Inno dei Marines · arrangiamento didattico",
  collection: "spartiti",
  credit: "Trascrizione dello spartito del video fornito · diteggiature completate per lo studio; accordi dalle indicazioni I, IV e V7 della fonte",
  mode: "major", baseKey: "G", videoKey: "G", beats: 4,
  progression: ["G", "D7/F#", "C/G"],
  progressionLabel: "I, V7 e IV nella posizione del video",
  links: [{ label: "Video originale · The Marines Hymn", url: "/videos/the-marines-hymn.mp4" }],
  fullTips: [
    "Sol maggiore, in 4/4. Il levare iniziale contiene Sol4–Si4 in crome; la sinistra entra sulla prima battuta completa.",
    "La sinistra alterna la triade Sol–Si–Re e la posizione Fa diesis–Do–Re dell'accordo di settima di dominante. Nella seconda frase compare Sol–Do–Mi.",
    "La ripetizione del primo tema e il D.C. al Fine sono già sviluppati: tema, ripetizione, seconda frase, ritorno al tema fino al Fine.",
    "Ogni frase termina con tre movimenti; il levare della frase successiva completa il ciclo di quattro. Gli ultimi tre accordi della sinistra sono segnati staccati nella fonte.",
    "Le diteggiature completano quelle visibili nello spartito e sono proposte per lo studio. Il tempo di 60 BPM è indicativo e regolabile.",
  ],
  parts: [
    section(1, "1 · Primo tema", 1, theme(), ["Nella prima battuta completa la destra ripete Re5 cambiando dito: 5–4–3–2, come indicato nello spartito.", "Studia i due accordi della sinistra mantenendo il Re4 come nota comune."]),
    section(2, "2 · Ripetizione del tema", 5, theme(), ["Ripeti il primo tema con lo stesso ritmo, rispettando le note puntate."]),
    section(3, "3 · Seconda frase", 9, middle(), ["Il levare Sol5–Fa diesis5 prepara la nuova frase.", "La sinistra tiene Sol–Do–Mi, poi torna a Sol–Si–Re."]),
    section(4, "4 · D.C. al Fine", 13, theme(), ["Torna al tema iniziale e fermati al Fine, dopo il Sol4 tenuto e i tre accordi conclusivi della sinistra."]),
  ],
};
