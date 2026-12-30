import type { Measure, Part, Song } from "../score";

// Trascrizione del video caricato dall'utente, comprese variazione e coda.
// Le sigle armoniche e le diteggiature sono indicazioni per lo studio.
const bass: Record<string, [string, string]> = {
  C: ["C3:4 E3+G3:4 r:4", "5 3/1"],
  C7: ["C3:4 E3+Bb3:4 r:4", "5 3/1"],
  F: ["F3:4 A3+C4:4 r:4", "5 3/1"],
  D7: ["D3:4 F#3+C4:4 r:4", "5 3/1"],
  G: ["G2:4 B2+D3:4 r:4", "5 3/1"],
  G7: ["G2:4 D3+F3:4 r:4", "5 2/1"],
  Am: ["A2:4 C3+E3:4 r:4", "5 3/1"],
};
const bar = (chord: string, rh: string, rf: string, extra: Partial<Measure> = {}): Measure => ({
  chords: [chord], rh, rf, lh: bass[chord][0], lf: bass[chord][1], ...extra,
});
const pickup = (first = false): Measure => ({
  chords: [], duration: 4, rh: first ? "G4:2 A4:2" : "[G4 A4 G4]:4",
  rf: first ? "2 3" : "1 2 1", lh: "r:4",
});

const firstLine = (variation: boolean) => [
  bar("C", variation ? "C5+E5:8 [D#5+E5+G5 D5 C5]:4" : "E4+C5:8 [E5 D5 C5]:4",
    variation ? "3/5 2/3/5 2 1" : "1/5 5 4 3"),
  bar("C7", variation ? "E5+G5:8 [D5 E5 D5]:4" : "G4+E5:8 [D5 E5 D5]:4",
    "1/5 4 5 4"),
  bar("F", "A4+C5:8 [A4 C5 A4]:4", "1/3 1 3 1"),
];
const secondLine = (variation: boolean) => [
  bar("C", "E4+G4:8 [G4 A4 G4]:4", "1/2 2 3 2"),
  bar("C", variation ? "C5+E5:8 [D#5+E5+G5 D5 C5]:4" : "E4+C5:8 [E5 D5 C5]:4",
    variation ? "3/5 2/3/5 2 1" : "1/5 5 4 3"),
  bar("D7", variation ? "E5:8 [C5+D5 E5 F#5]:4" : "F#4+E5:8 [C5+D5 E5 F#5]:4",
    variation ? "1 1/2 3 4" : "1/5 1/2 3 4"),
  bar("G", "B4_+G5_:12", "1/5", {
    lh: "G3:4 B3+D4:4 [E3 D3 B2]:4", lf: "5 3/1 1 2 4",
  }),
];
const thirdLine = () => [
  bar("G7", "B4+G5:8 [D5 E5 F5]:4", "1/5 2 3 4"),
  bar("C", "E5+G5:8 [E5 G5 E5]:4", "3/5 3 5 3"),
  bar("C7", "C5:8 [D5 C5 Bb4]:4", "1 5 4 3"),
  bar("F", "F4+A4:6 F4:2 [A4 C5 A4]:4", "1/2 1 3 5 3"),
];
const fourthLine = () => [
  bar("C", "E4+G4:8 [G4 A4 G4]:4", "1/2 2 3 2"),
  bar("C", "E4+C5:8 [E5 D5 C5]:4", "1/5 5 4 3", { lh: bass.G[0], lf: bass.G[1], chords: ["C/G"] }),
  bar("G", "G4+E5:8 [D5 E5 D5]:4", "1/5 4 5 4", { lh: bass.C[0], lf: bass.C[1], chords: ["C"] }),
  bar("C", "E4+C5:8 [A4 G4 E4]:4", "1/3 3 2 1"),
  bar("G", "G4:8", "2", { duration: 8, lh: "G2:4 B2+D3:4", lf: "5 2/1" }),
];
const variationEnding = () => bar("C", "E4+G4:8", "1/2", {
  duration: 8, lh: "C3:4 E3+G3:4", lf: "5 3/1",
});

const coda = (): Measure[] => [
  pickup(),
  bar("Am", "A4+C5:8 [D#5+E5+G5 D5 C5]:4", "2/4 2/3/5 2 1"),
  bar("G", "E5+G5:8 [D5 E5 D5]:4", "3/5 2 3 2"),
  bar("C", "C5_+E5_:12", "1/3", {
    lh: "C3:4 E3+G3:4 [A3 G3 E3]:4", lf: "5 3/1 1 2 4",
  }),
  bar("C", "C5+E5:8", "1/3", { duration: 8, lh: "C3:4 E3+G3:4", lf: "5 3/1" }),
];
const octaveLower = (rh: string) => rh.replace(/([A-G][#b]?)(\d)/g, (_, pitch: string, octave: string) => `${pitch}${Number(octave) - 1}`);

const section = (id: number, title: string, measures: Measure[], tips: string[], tempo = 70, hasPickup = false): Part => ({
  id, title, subtitle: "Arrangiamento del video · entrambe le mani",
  focus: title, tempo, measures, tips, ...(hasPickup ? { pickup: true } : {}),
});

export const amazingGraceSpartito: Song = {
  slug: "amazing-grace-spartito",
  title: "Amazing Grace · Alfred",
  composer: "Tradizionale · melodia NEW BRITAIN",
  collection: "spartiti",
  credit: "Arrangiamento Alfred's Adult All-in-One Course, dal video fornito · diteggiature e sigle armoniche per lo studio",
  mode: "major", baseKey: "C", videoKey: "C", beats: 3,
  progression: ["C", "C7", "F", "D7", "G7", "Am", "G"],
  links: [{ label: "Video originale · tutorial Alfred", url: "/videos/amazing-grace-alfred.mp4" }],
  fullTips: [
    "Do maggiore, in 3/4. Il levare iniziale contiene Sol–La in crome; molti gruppi successivi sono terzine: tre note nello spazio di un movimento.",
    "La sinistra alterna un basso sul primo tempo e un bicordo sul secondo, poi una pausa. Rispetta le legature fra le note uguali: non ribatterle.",
    "Sono incluse l'esposizione, la variante più breve del video e la coda, ripetuta più lentamente con la sola destra un'ottava sotto.",
    "Le diteggiature sono indicazioni per lo studio. Negli accordi segnati con arpeggio verticale nel video, il lettore riproduce le note insieme: durante lo studio puoi distribuirne l'attacco dal basso verso l'alto.",
    "Il tempo è regolabile; le dinamiche e il pedale espressivo del video non sono automatizzati.",
  ],
  parts: [
    section(1, "1 · Esposizione: prima frase", [pickup(true), ...firstLine(false)], ["Inizia piano e legato; il basso entra dopo il levare."], 68, true),
    section(2, "2 · Esposizione: salita al Sol", [...secondLine(false), thirdLine()[0]], ["Prepara Fa diesis e il passaggio al Sol acuto; tieni il bicordo legato fra le ultime due battute."], 68),
    section(3, "3 · Esposizione: risposta", thirdLine().slice(1), ["Studia il Si bemolle della discesa e il ritmo puntato nella risposta."], 68),
    section(4, "4 · Esposizione: conclusione", fourthLine(), ["La frase termina con una battuta di due movimenti, prima del nuovo levare."], 68),
    section(5, "5 · Variante: prima frase", [pickup(), ...firstLine(true)], ["Il nuovo levare è una terzina. Gli accordi alla destra rendono la ripresa più piena."], 76, true),
    section(6, "6 · Variante: salita", [...secondLine(true), thirdLine()[0]], ["Nella salita resta solo il Mi acuto prima del gruppo di terzina; il bicordo successivo è legato fra due battute."], 76),
    section(7, "7 · Variante: conclusione breve", [...thirdLine().slice(1), variationEnding()], ["Nel video questa ripresa conclude direttamente dopo la risposta, sul bicordo Mi–Sol."], 76),
    section(8, "8 · Coda", coda(), ["Suona piano; tieni Do e Mi legati nelle ultime due battute."], 66, true),
    section(9, "9 · Coda all'ottava inferiore", coda().map((m) => ({ ...m, rh: octaveLower(m.rh) })), ["Ripeti più lentamente con la destra un'ottava sotto; la sinistra resta nella stessa posizione."], 56, true),
  ],
};
