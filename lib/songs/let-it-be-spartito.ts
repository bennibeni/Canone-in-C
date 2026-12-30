import type { Measure, Part, Song } from "../score";

// Spartito della melodia e accordi della tastiera virtuale del video fornito.
// Ripetizioni sviluppate secondo l'esecuzione, non secondo altre versioni del brano.
const voicings: Record<string, string> = {
  C: "C3+E3+G3", G: "B2+D3+G3", "G/B": "B2+D3+G3",
  Am: "C3+E3+A3", F: "C3+F3+A3",
};
const bar = (chords: string[], rh: string, rf: string, durations = [8, 8]): Measure => ({
  chords, rh, rf,
  chordOffsets: durations.map((_, i) => durations.slice(0, i).reduce((a, n) => a + n, 0)),
  lh: chords.map((chord, i) => `${voicings[chord]}:${durations[i]}`).join(" "),
  lf: chords.map(() => "5/3/1").join(" "),
});
const verseOpening = (): Measure[] => [
  bar(["C", "G"], "G4:2 G4:2 A4:2 E4:2 G4:2 G4:2 C5:2 D5:2", "3 3 4 1 1 1 4 5"),
  bar(["Am", "F"], "E5:2 E5:2 E5:2 D5:2 D5:2 C5:2 C5:4", "4 4 4 3 3 2 2"),
];
const response = (): Measure => bar(["C", "G"],
  "E5:2 E5:2 F5:2 E5:2 E5:2 D5:4 E5:1 D5:1", "4 4 5 4 4 3 4 3");
const firstVerse = (): Measure[] => [
  ...verseOpening(), response(),
  bar(["F", "C"], "D5:2 C5:6 r:4 r:2 G4:2", "3 2 1"),
];
const secondVerse = (): Measure[] => [
  ...verseOpening(), response(),
  bar(["F", "C", "G/B"], "D5:2 C5:6 r:4 E5:2 D5:2", "3 2 4 3", [8, 4, 4]),
];
const refrain = (final: boolean): Measure[] => [
  bar(["Am", "G"], "C5:4 E5:2 G5:2 A5:2 G5:2 G5:2 G5:2", "1 2 4 5 4 4 4"),
  bar(["F", "C"], "E5:1 D5:1 C5:2 A4:2 G4:2 E5:8", "5 4 3 2 1 4"),
  response(),
  bar(["F", "C"], final ? "D5:2 C5_:6 C5:8" : "D5:2 C5_:6 C5:4 r:2 G4:2",
    final ? "3 2 2" : "3 2 2 1"),
];
const section = (id: number, title: string, firstMeasure: number, measures: Measure[], tips: string[], pickup = false): Part => ({
  id, title, firstMeasure, measures, tips, pickup,
  subtitle: "Versione del video · melodia e accordi tenuti",
  focus: `Battute ${firstMeasure}–${firstMeasure + measures.length - (pickup ? 2 : 1)}`,
  tempo: 50,
});

export const letItBeSpartito: Song = {
  slug: "let-it-be-spartito",
  title: "Let It Be (spartito)",
  composer: "John Lennon / Paul McCartney",
  collection: "spartiti",
  credit: "Trascrizione del video fornito · Piano Thy Nguyen · melodia dallo spartito, accordi dalla tastiera virtuale; diteggiature proposte",
  mode: "major", baseKey: "C", videoKey: "C", beats: 4,
  progression: ["C", "G", "Am", "F"],
  progressionLabel: "gli accordi principali",
  links: [{ label: "Video originale · Piano Thy Nguyen", url: "/videos/let-it-be-tutorial.mp4" }],
  fullTips: [
    "Do maggiore, in 4/4. Due Sol4 di semicroma introducono il brano; la sinistra entra dopo questo breve levare.",
    "La melodia segue lo spartito del video. La sinistra riproduce le triadi tenute della tastiera virtuale: Do–Mi–Sol, Si–Re–Sol, Do–Mi–La e Do–Fa–La.",
    "Quasi ogni battuta contiene due accordi, uno ogni due movimenti. Prima del ritornello, Fa dura due tempi, Do un tempo e Sol/Si un tempo.",
    "Le due esecuzioni del video sono sviluppate in sequenza: strofa, seconda frase e ritornello, poi ripresa con conclusione tenuta. Le legature sul Do finale non richiedono un nuovo attacco.",
    "Le diteggiature sono proposte per lo studio. Il tempo di 50 BPM è indicativo e regolabile.",
  ],
  parts: [
    section(1, "Prima strofa", 1, [
      { chords: [], duration: 2, rh: "G4:1 G4:1", rf: "3 3", lh: "r:2" },
      ...firstVerse(),
    ], ["Prepara il levare senza accompagnamento. Tieni ogni accordo della sinistra per due movimenti."], true),
    section(2, "Seconda frase", 5, secondVerse(), ["Il Sol/Si conclusivo prepara La minore, all'inizio del ritornello."]),
    section(3, "Primo ritornello", 9, refrain(false), ["La melodia sale al La5. Tieni il Do5 legato anche quando cambia l'accordo della sinistra."]),
    section(4, "Ripresa · prima strofa", 13, firstVerse(), ["Riprendi la strofa direttamente, senza ripetere il levare iniziale."]),
    section(5, "Ripresa · seconda frase", 17, secondVerse(), ["Mantieni regolari i cambi della sinistra, mentre la destra rispetta note lunghe e pause."]),
    section(6, "Ritornello e conclusione", 21, refrain(true), ["Il finale del video chiude sul Do5 legato: lascialo risuonare insieme alla triade di Do della sinistra."]),
  ],
};
