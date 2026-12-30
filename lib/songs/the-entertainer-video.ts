import type { Measure, Part, Song } from "../score";

// Trascrizione del video caricato: introduzione e primo tema con ripetizione.
// La versione già presente in Boogies & Blues ha dati e accompagnamenti distinti.
const bar = (chords: string[], rh: string, rf: string, lh: string, lf = ""): Measure => ({ chords, rh, rf, lh, lf });
const c7Bass = "C3:4 E3+G3:4 C3:4 E3+Bb3:4";
const cBass = "C3:4 E3+G3:4 E3+G3:4 r:4";
const cFbass = "C3:4 F3+A3:4 E3+G3:4 r:4";
const gBass = "C3+E3+G3:4 r:4 B2+F3+G3:4 r:4";
const opening = (): Measure => bar(["C", "C7"], "E4:2 C5:4 E4:2 C5:4 E4:2 C5_:2", "1 5 1 5 1 5", c7Bass, "5 3/1 5 3/1");
const sustained = (): Measure => bar(["F/C", "C"], "C5_:8 C5:2 C5:2 D5:2 D#5:2", "5 5 1 2 3", cFbass, "5 2/1 3/1");
const rising = (closing = false): Measure => bar(["C", "G7"], "E5:2 C5:2 D5:2 E5_:2 E5:2 B4:2 D5:4", "4 2 3 4 4 1 3",
  closing ? "G3+C4:4 r:4 B2+F3+G3:4 r:4" : gBass,
  closing ? "4/1 5/2/1" : "5/3/1 5/2/1");
const turn = (last = false): Measure => bar(["C"], last ? "C5:12 C5:2 D5:2" : "C5:12 D4:2 D#4:2", last ? "5 1 2" : "5 1 2", cBass, "5 3/1 3/1");
const firstPhrase = (): Measure[] => [opening(), sustained(), rising(), turn()];
const secondPhrase = (): Measure[] => [
  opening(),
  bar(["C"], "C5:12 A4:2 G4:2", "5 4 3", cBass, "5 3/1 3/1"),
  bar(["D7"], "F#4:2 A4:2 C5:2 E5_:2 E5:2 D5:2 C5:2 A4:2", "2 1 3 5 5 4 3 2",
    "D3:4 F#3+A3:4 D3:4 F#3+A3:4", "5 3/1 5 3/1"),
  bar(["G7"], "F4+D5:12 D4:2 D#4:2", "1/5 1 2", "G3:4 G2:4 A2:4 B2:4", "1 5 4 3"),
];
const fourthPhrase = (final: boolean): Measure[] => [
  bar(["C", "C7/Bb"], "E5:2 C5:2 D5:2 E5_:2 E5:2 C5:2 D5:2 C5:2", "5 3 4 5 5 3 4 3",
    "C4:8 Bb3+C4:8", "1 2/1"),
  bar(["F/A", "Fm/Ab"], "E5:2 C5:2 D5:2 E5_:2 E5:2 C5:2 D5:2 C5:2", "5 3 4 5 5 3 4 3",
    "A3+C4:8 Ab3+C4:8", "3/1 3/1"),
  rising(true),
  bar(["C"], final ? "C5:12 r:4" : "C5:12 D4:2 D#4:2", final ? "5" : "5 1 2",
    final ? "C3+E3+G3:4 G2:4 C2:4 r:4" : "C3+E3+G3:4 G2:4 A2:4 B2:4",
    final ? "5/3/1 1 5" : "5/3/1 5 4 3"),
];
const intro: Measure[] = [
  bar(["G"], "D6:2 E6:2 C6:2 A5_:2 A5:2 B5:2 G5:4", "4 5 3 1 1 2 1", "r:16"),
  bar(["G"], "D5:2 E5:2 C5:2 A4_:2 A4:2 B4:2 G4:4", "4 5 3 1 1 2 1", "r:16"),
  bar(["G7"], "D4:2 E4:2 C4:2 A3_:2 A3:2 B3:2 r:4", "4 5 3 1 1 2", "r:8 r:4 A3:2 Ab3:2", "1 2"),
  bar(["G7"], "r:8 B3+F4+G4:4 D4:2 D#4:2", "1/4/5 1 2", "G3:4 r:4 G2:4 r:4", "1 5"),
];
const section = (id: number, title: string, firstMeasure: number, measures: Measure[], tips: string[]): Part => ({
  id, title, firstMeasure, measures, tips, tempo: 90,
  subtitle: "Versione del video · primo tema ragtime",
  focus: `Battute ${firstMeasure}–${firstMeasure + measures.length - 1}`,
});

export const theEntertainerVideo: Song = {
  slug: "the-entertainer-video",
  title: "The Entertainer · dal video",
  composer: "Scott Joplin",
  collection: "spartiti",
  credit: "Arrangiamento trascritto dal video fornito · Piano Thy Nguyen · diteggiature completate e sigle armoniche proposte",
  mode: "major", baseKey: "C", videoKey: "C", beats: 4,
  progression: ["C", "C7", "F", "Fm", "D7", "G7"],
  links: [{ label: "Video originale · The Entertainer", url: "/videos/the-entertainer-tutorial.mp4" }],
  fullTips: [
    "Do maggiore, in 4/4: introduzione e primo tema ripetuto, come nell'esecuzione del video.",
    "Nell'introduzione la prima battuta suona un'ottava sopra lo scritto, per il segno 8va. Le due discese successive riprendono lo stesso disegno un'ottava più in basso ogni volta.",
    "La destra è sincopata: le note legate attraversano il movimento e non si ribattono. La sinistra alterna bassi, bicordi e pause.",
    "La ripetizione del tema è sviluppata per intero, con il primo e il secondo finale. L'accompagnamento segue questo video ed è distinto dalla versione già presente in «Boogies & Blues».",
    "Le diteggiature completano quelle visibili nello spartito e sono proposte per lo studio. Il tempo di 90 BPM è indicativo e regolabile.",
  ],
  parts: [
    section(1, "1 · Introduzione", 1, intro, ["Inizia dalla discesa Re6–Mi6–Do6–La5–Si5–Sol5. Ogni ripresa scende di un'ottava.", "Nella terza battuta la sinistra suona La3–La bemolle3 mentre la destra è in pausa."]),
    section(2, "2 · Tema: prima frase", 5, firstPhrase(), ["Il Do5 finale della prima battuta continua nella successiva: segui la legatura senza ribatterlo."]),
    section(3, "3 · Tema: seconda frase", 9, secondPhrase(), ["Prepara il Fa diesis della salita. Il bicordo Fa4–Re5 nella quarta battuta resta tenuto per tre tempi."]),
    section(4, "4 · Tema: ripresa", 13, [opening(), sustained(), rising(), turn(true)], ["Riprendi la frase iniziale; nell'ultima battuta Do5–Re5 preparano la conclusione."]),
    section(5, "5 · Primo finale", 17, fourthPhrase(false), ["Il passaggio Fa/La–Fa minore/La bemolle muove una sola nota della sinistra. Le ultime due crome preparano la ripetizione."]),
    section(6, "6 · Ripetizione: prima frase", 21, firstPhrase(), ["Ripeti il tema mantenendo la sinistra regolare e la destra legata."]),
    section(7, "7 · Ripetizione: seconda frase", 25, secondPhrase(), ["Ascolta il contrasto fra la salita cromatica e il bicordo tenuto che segue."]),
    section(8, "8 · Ripetizione: ripresa", 29, [opening(), sustained(), rising(), turn(true)], ["Prepara il passaggio al finale con Do5–Re5."]),
    section(9, "9 · Secondo finale e chiusura", 33, fourthPhrase(true), ["La conclusione del video lascia la destra sul Do5, mentre la sinistra scende fino al Do2 prima della pausa finale."]),
  ],
};
