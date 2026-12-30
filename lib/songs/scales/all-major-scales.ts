import type { Song } from "../../score";

// Le dodici scale maggiori della tabella nel video, nell'ordine mostrato.
// Do diesis e Fa diesis mantengono le grafie Mi diesis e Si diesis della fonte.
const scales = [
  { name: "Do maggiore", chord: "C", notes: "C4 D4 E4 F4 G4 A4 B4 C5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "Do diesis maggiore", chord: "C#", notes: "C#4 D#4 E#4 F#4 G#4 A#4 B#4 C#5", fingers: "2 3 1 2 3 4 1 2" },
  { name: "Re maggiore", chord: "D", notes: "D4 E4 F#4 G4 A4 B4 C#5 D5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "Mi bemolle maggiore", chord: "Eb", notes: "Eb4 F4 G4 Ab4 Bb4 C5 D5 Eb5", fingers: "3 1 2 3 4 1 2 3" },
  { name: "Mi maggiore", chord: "E", notes: "E4 F#4 G#4 A4 B4 C#5 D#5 E5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "Fa maggiore", chord: "F", notes: "F4 G4 A4 Bb4 C5 D5 E5 F5", fingers: "1 2 3 4 1 2 3 4" },
  { name: "Fa diesis maggiore", chord: "F#", notes: "F#4 G#4 A#4 B4 C#5 D#5 E#5 F#5", fingers: "2 3 4 1 2 3 1 2" },
  { name: "Sol maggiore", chord: "G", notes: "G4 A4 B4 C5 D5 E5 F#5 G5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "La bemolle maggiore", chord: "Ab", notes: "Ab4 Bb4 C5 Db5 Eb5 F5 G5 Ab5", fingers: "3 4 1 2 3 1 2 3" },
  { name: "La maggiore", chord: "A", notes: "A4 B4 C#5 D5 E5 F#5 G#5 A5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "Si bemolle maggiore", chord: "Bb", notes: "Bb4 C5 D5 Eb5 F5 G5 A5 Bb5", fingers: "2 1 2 3 1 2 3 4" },
  { name: "Si maggiore", chord: "B", notes: "B4 C#5 D#5 E5 F#5 G#5 A#5 B5", fingers: "1 2 3 1 2 3 4 5" },
];

export const allMajorScales: Song = {
  slug: "all-major-scales",
  title: "All major scales · scale maggiori",
  composer: "Studio di tecnica pianistica",
  collection: "scales",
  credit: "Note dalla tabella e dall'esecuzione del video fornito · Piano Thy Nguyen · diteggiature proposte per lo studio",
  mode: "major", baseKey: "C", videoKey: "C", beats: 4,
  progression: scales.map(({ chord }) => chord),
  progressionLabel: "le dodici scale maggiori",
  links: [{ label: "Video originale · All Major Scales", url: "/videos/all-major-scales.mp4" }],
  fullTips: [
    "Le dodici scale maggiori, nell'ordine del video: Do, Do diesis, Re, Mi bemolle, Mi, Fa, Fa diesis, Sol, La bemolle, La, Si bemolle e Si.",
    "Ogni parte contiene una scala ascendente di un'ottava con la sola mano destra. La sinistra resta in pausa, come nel video.",
    "Lo schema della scala maggiore è tono–tono–semitono–tono–tono–tono–semitono. I semitoni si trovano fra il terzo e il quarto grado e fra il settimo e l'ottavo.",
    "Le grafie seguono la tabella: Mi diesis suona come Fa e Si diesis come Do, ma i nomi conservano la successione dei gradi della scala.",
    "Le note sono distribuite in crome regolari per lo studio, a 75 BPM indicativi e regolabili. Le diteggiature sono proposte, non una verifica integrale delle dita usate nel video.",
    "Per ripetere una singola scala scegli la relativa parte e attiva «Ripeti».",
  ],
  parts: scales.map(({ name, chord, notes, fingers }, i) => ({
    id: i + 1,
    title: `${i + 1} · ${name}`,
    subtitle: "Scala maggiore · un'ottava ascendente · mano destra",
    focus: name,
    tempo: 75,
    firstMeasure: i + 1,
    tips: [
      `Note: ${notes.replace(/\d/g, "").split(" ").join(" – ")}.`,
      `Diteggiatura proposta della destra: ${fingers.split(" ").join("–")}. Prepara i passaggi del pollice mantenendo la mano rilassata.`,
      "Mantieni uguale la durata di ogni nota, anche nei passaggi fra tasti bianchi e neri.",
    ],
    measures: [{ chords: [chord], rh: notes.split(" ").map((note) => `${note}:2`).join(" "), rf: fingers, lh: "r:16" }],
  })),
};
