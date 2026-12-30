import type { Measure, Part, Song } from "../score";

// Trascrizione del video fornito. La seconda esposizione sale da Fa a Sol.
// Diteggiature e sigle armoniche sono proposte per lo studio.
const alternating = "F2:4 C2:4 F2:4 C2:4";
const walk = "F2:4 C2:4 C2:2 C2:2 D2:2 E2:2";
const main = (chromatic = false): Measure => ({
  chords: chromatic ? ["F", "Eb", "Dm", "Db"] : ["F"],
  rh: "A4:2 C5:2 C5:3 D5:1 C5:2 A4:2 F4:3 G4:1",
  rf: "3 4 4 5 4 3 1 2",
  lh: chromatic ? "F2:4 Eb2:4 D2:4 Db2:4" : alternating,
  lf: chromatic ? "1 2 3 4" : "1 5 1 5",
});
const response = (pause = false): Measure => ({
  chords: ["F"],
  rh: pause ? "A4:2 A4:2 G4:2 G4:2 F4:4 r:2 F4:1 G4:1" : "A4:2 A4:2 G4:2 F4:2 G4:6 F4:1 G4:1",
  rf: pause ? "3 3 2 2 1 1 2" : "3 3 2 1 2 1 2",
  lh: pause ? "C2:4 C2:4 F2:2 C2:2 D2:2 E2:2" : walk,
  lf: pause ? "5 5 1 5 4 3" : "1 5 5 5 4 3",
});
const cadence = (): Measure => ({
  chords: ["C", "F"],
  rh: "A4:2 A4:2 G4:2 G4:2 F4:8", rf: "3 3 2 2 1",
  lh: "G2:4 C2:4 F2:2 F2:2 G2:2 A2:2", lf: "2 5 3 3 2 1",
});
const chorus = (): Measure => ({
  chords: ["Bb"], rh: "Bb4:4 Bb4:4 D5:2 D5:2 r:2 D5:2", rf: "2 2 4 4 4",
  lh: "Bb2:4 F2:4 Bb2:4 F2:4", lf: "1 5 1 5",
});
const chorusResponse = (): Measure => ({
  chords: ["F", "C"],
  rh: "C5:2 C5:2 A4:2 F4:2 G4:4 r:2 F4:1 G4:1", rf: "5 5 3 1 2 1 2",
  lh: "F2:4 C2:4 C2:4 D2:2 E2:2", lf: "1 5 5 4 3",
});
const ending = (): Measure => ({
  chords: ["F"], rh: "A4:2 A4:2 G4:2 G4:2 F4:2 C5:2 F5:2 r:2", rf: "3 3 2 2 1 3 5",
  lh: "C2:4 C2:4 F2:2 C2:2 F2:4", lf: "5 5 1 5 1",
});

// Trasposizione di tono delle sole note fornite, compresi i passaggi cromatici.
const upNote: Record<string, string> = { C: "D", Db: "Eb", D: "E", Eb: "F", E: "F#", F: "G", G: "A", A: "B", Bb: "C", B: "C#" };
const upChord: Record<string, string> = { F: "G", C: "D", Bb: "C", Eb: "F", Dm: "Em", Db: "Eb" };
const up = (line: string) => line.replace(/([A-G][b#]?)(\d)/g, (_, pitch: string, octave: string) => {
  const next = upNote[pitch];
  if (!next) throw new Error(`Nota non prevista: ${pitch}`);
  const wrapped = pitch === "Bb" || pitch === "B";
  return `${next}${Number(octave) + (wrapped ? 1 : 0)}`;
});
const inG = (m: Measure): Measure => ({ ...m, rh: up(m.rh), lh: up(m.lh), chords: m.chords.map((c) => upChord[c]) });
const phrases = (): Measure[][] => [
  [main(), response(), main(), cadence()],
  [chorus(), chorusResponse(), main(true), response(true)],
  [main(), response(), main(), cadence()],
  [chorus(), chorusResponse(), main(true), ending()],
];
const makeParts = (second: boolean): Part[] => phrases().map((measures, i) => ({
  id: i + (second ? 5 : 1),
  title: `${second ? "Sol" : "Fa"} · ${i % 2 === 0 ? "Strofa" : "Ritornello"}${i >= 2 ? " e ripresa" : ""}`,
  subtitle: `${second ? "Seconda esposizione in Sol" : "Prima esposizione in Fa"} · basso alternato`,
  focus: `Battute ${i * 4 + (second ? 17 : 1)}–${i * 4 + (second ? 20 : 4)}`,
  firstMeasure: i * 4 + (second ? 17 : 1),
  tempo: 109,
  tips: [
    "Le coppie puntate sono croma puntata e semicroma: mantieni regolari i quattro movimenti della sinistra.",
    ...(i % 2 === 1 ? ["Il basso scende cromaticamente prima della risposta: studialo separatamente, poi aggiungi la melodia."] : ["La sinistra alterna il basso e la nota più grave; le brevi scale preparano la battuta successiva."]),
    "Diteggiature proposte per lo studio: il tutorial mostra una tastiera virtuale, senza mani reali.",
  ],
  ...(i === 0 && !second ? { pickup: true } : {}),
  measures: [
    ...(i === 0 && !second ? [{ chords: [], duration: 2, rh: "F4:1 G4:1", rf: "1 2", lh: "r:2" } satisfies Measure] : []),
    ...measures.map((m) => second ? inG(m) : m),
  ],
}));

export const ohSusannaSpartito: Song = {
  slug: "oh-susanna-spartito",
  title: "Oh! Susanna · dal video",
  composer: "Stephen Foster (1848)",
  collection: "spartiti",
  credit: "Note dallo spartito e dalla tastiera virtuale del video fornito · Piano Thy Nguyen · sigle armoniche e diteggiature proposte",
  mode: "major", baseKey: "F", videoKey: "F", beats: 4,
  progression: ["F", "Bb", "C", "G", "D"],
  progressionLabel: "accordi principali delle due tonalità",
  links: [{ label: "Video originale · Piano Thy Nguyen", url: "/videos/oh-susanna-tutorial.mp4" }],
  fullTips: [
    "Versione del video: 16 battute in Fa maggiore, poi 16 in Sol maggiore, con basso alternato e passaggi cromatici. Il levare iniziale è formato da due semicrome.",
    "Il tempo mostrato nel tutorial è 109 BPM, in 4/4. Le note brevi del basso danno il carattere saltellante dell'accompagnamento.",
    "Le durate del ritornello sono ricondotte alla pulsazione della sinistra: la visualizzazione automatica del video mostra alcuni valori puntati sovrapposti alle pause successive.",
    "Questa trascrizione è distinta dalla versione semplificata già presente in «4 Chords Songs». Le diteggiature sono suggerimenti per lo studio.",
  ],
  parts: [...makeParts(false), ...makeParts(true)],
};
