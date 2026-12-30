import type { Song } from "../../score";

// Le dodici righe della tabella nel video: scale minori armoniche ascendenti.
// Grafie originali conservate, inclusi Si diesis, Mi diesis, Do bemolle e Fa bemolle.
const scales = [
  { name: "Do minore", chord: "Cm", notes: "C4 D4 Eb4 F4 G4 Ab4 B4 C5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "Do diesis minore", chord: "C#m", notes: "C#4 D#4 E4 F#4 G#4 A4 B#4 C#5", fingers: "3 4 1 2 3 1 2 3" },
  { name: "Re minore", chord: "Dm", notes: "D4 E4 F4 G4 A4 Bb4 C#5 D5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "Mi bemolle minore", chord: "Ebm", notes: "Eb4 F4 Gb4 Ab4 Bb4 Cb5 D5 Eb5", fingers: "3 1 2 3 4 1 2 3" },
  { name: "Mi minore", chord: "Em", notes: "E4 F#4 G4 A4 B4 C5 D#5 E5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "Fa minore", chord: "Fm", notes: "F4 G4 Ab4 Bb4 C5 Db5 E5 F5", fingers: "1 2 3 4 1 2 3 4" },
  { name: "Fa diesis minore", chord: "F#m", notes: "F#4 G#4 A4 B4 C#5 D5 E#5 F#5", fingers: "2 3 1 2 3 1 2 3" },
  { name: "Sol minore", chord: "Gm", notes: "G4 A4 Bb4 C5 D5 Eb5 F#5 G5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "La bemolle minore", chord: "Abm", notes: "Ab4 Bb4 Cb5 Db5 Eb5 Fb5 G5 Ab5", fingers: "3 4 1 2 3 1 2 3" },
  { name: "La minore", chord: "Am", notes: "A4 B4 C5 D5 E5 F5 G#5 A5", fingers: "1 2 3 1 2 3 4 5" },
  { name: "Si bemolle minore", chord: "Bbm", notes: "Bb4 C5 Db5 Eb5 F5 Gb5 A5 Bb5", fingers: "2 1 2 3 1 2 3 4" },
  { name: "Si minore", chord: "Bm", notes: "B4 C#5 D5 E5 F#5 G5 A#5 B5", fingers: "1 2 3 1 2 3 4 5" },
];

export const allMinorScales: Song = {
  slug: "all-minor-scales",
  title: "All minor scales · minori armoniche",
  composer: "Studio di tecnica pianistica",
  collection: "scales",
  credit: "Note dalla tabella e dall'esecuzione del video fornito · Piano Thy Nguyen · diteggiature proposte per lo studio",
  mode: "minor", baseKey: "Eb", videoKey: "Eb", beats: 4,
  progression: scales.map(({ chord }) => chord),
  progressionLabel: "le dodici scale minori armoniche",
  links: [{ label: "Video originale · All Minor Scales", url: "/videos/all-minor-scales.mp4" }],
  fullTips: [
    "Il video presenta le dodici scale minori armoniche: rispetto alla minore naturale, il settimo grado è alzato di un semitono.",
    "Ogni parte contiene una scala ascendente di un'ottava, suonata con la sola mano destra. La sinistra resta in pausa, come nel video.",
    "La tabella conserva i nomi teorici: Si diesis suona come Do, Mi diesis come Fa, Do bemolle come Si e Fa bemolle come Mi.",
    "Le otto note sono distribuite in crome regolari per lo studio, a 60 BPM regolabili. Le diteggiature sono proposte e non una verifica integrale delle dita usate nel video.",
    "Per ripetere una singola scala scegli la relativa parte e attiva «Ripeti».",
  ],
  parts: scales.map(({ name, chord, notes, fingers }, i) => ({
    id: i + 1,
    title: `${i + 1} · ${name}`,
    subtitle: "Minore armonica · un'ottava ascendente · mano destra",
    focus: name,
    tempo: 60,
    firstMeasure: i + 1,
    tips: [
      `Note: ${notes.replace(/\d/g, "").split(" ").join(" – ")}.`,
      `Diteggiatura proposta della destra: ${fingers.split(" ").join("–")}. Prepara i passaggi del pollice senza sollevare la mano.`,
      "Ascolta il salto di tre semitoni fra il sesto e il settimo grado, caratteristico della scala minore armonica.",
    ],
    measures: [{ chords: [chord], rh: notes.split(" ").map((note) => `${note}:2`).join(" "), rf: fingers, lh: "r:16" }],
  })),
};
