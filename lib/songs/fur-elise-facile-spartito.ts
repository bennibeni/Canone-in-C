import type { Measure, Part, Song } from "../score";

// Trascrizione del solo arrangiamento contenuto nel video fornito.
// Durate in sedicesimi: una battuta di 3/8 vale 6.
const aBass = "A2:1 E3:1 A3:1 r:1 r:2";
const eBass = "E3:1 G#3:1 B3:1 r:1 r:2";
const bar = (chord: string, rh: string, rf: string, lh = "r:6", lf = "", extra: Partial<Measure> = {}): Measure => ({
  chords: [chord], rh, rf, lh, lf, ...extra,
});
const pickup = (): Measure => ({ chords: [], duration: 2, rh: "E5:1 D#5:1", rf: "5 4", lh: "r:2" });
const motif = (): Measure => bar("E", "E5:1 D#5:1 E5:1 B4:1 D5:1 C5:1", "5 4 5 2 4 3");
const aAnswer = (): Measure => bar("Am", "A4:2 r:1 C4:1 E4:1 A4:1", "1 1 2 5", aBass, "5 2 1");
const eAnswer = (closing = false): Measure => bar("E", closing ? "B4:2 r:1 E4:1 C5:1 B4:1" : "B4:2 r:1 E4:1 G#4:1 B4:1",
  closing ? "5 1 5 4" : "5 1 3 5", eBass, "5 3 1");
const highAnswer = (): Measure => bar("Am", "C5:2 r:1 E4:1 E5:1 D#5:1", "5 1 5 4", aBass, "5 2 1");
const themeFirst = (): Measure[] => [motif(), aAnswer(), eAnswer(), highAnswer()];
const themeSecond = (): Measure[] => [motif(), aAnswer(), eAnswer(true)];
const firstEnding = (): Measure => bar("Am", "A4:2 r:2", "1", "A2:1 E3:1 A3:1 r:1", "5 2 1", { duration: 4 });
const secondEnding = (): Measure => bar("Am", "A4:2 r:1 B4:1 C5:1 D5:1", "1 2 3 4", aBass, "5 2 1");

const middle = (): Measure[] => [
  bar("C", "E5:3 G4:1 F5:1 E5:1", "5 1 4 3", "C3:1 G3:1 C4:1 r:1 r:2", "5 2 1"),
  bar("G/B", "D5:3 F4:1 E5:1 D5:1", "5 1 4 3", "B2:1 G3:1 B3:1 r:1 r:2", "5 2 1"),
  bar("Am", "C5:3 E4:1 D5:1 C5:1", "5 1 4 3", aBass, "5 2 1"),
  bar("E", "B4:2 E4:1 E4:1 E5:1 r:1", "4 1 1 5", "E2:1 E3:1 r:2 r:1 E4:1", "5 1 1"),
];
const bridge = (): Measure[] => [
  bar("E", "r:1 E5:1 E6:1 D#5:1 E5:1 D#5:1", "1 5 2 3 2", "E5:1 r:1 r:2 r:2", "1"),
  bar("E", "E5:1 D#5:1 E5:1 D#5:1 E5:1 D#5:1", "3 2 3 2 3 2"),
  motif(),
];
const conclusion = (): Measure[] => [
  motif(), aAnswer(), eAnswer(true),
  bar("Am", "C4+A4:4", "1/5", "A2:4", "5", { duration: 4 }),
];
const section = (id: number, title: string, measures: Measure[], tips: string[], hasPickup = false): Part => ({
  id, title, measures, tips, tempo: 28,
  subtitle: "Versione facile del video · entrambe le mani",
  focus: title,
  ...(hasPickup ? { pickup: true } : {}),
});

export const furEliseFacileSpartito: Song = {
  slug: "fur-elise-facile-spartito",
  title: "Für Elise · versione facile",
  composer: "Ludwig van Beethoven",
  collection: "spartiti",
  credit: "Arrangiamento semplificato trascritto dal video fornito · Piano Thy Nguyen · diteggiature e sigle armoniche proposte",
  mode: "minor", baseKey: "C", videoKey: "C", beats: 1.5, timeSignature: "3/8",
  progression: ["Am", "E", "C", "G/B"],
  links: [{ label: "Video originale · Piano Thy Nguyen", url: "/videos/fur-elise-easy-tutorial.mp4" }],
  fullTips: [
    "La minore, in 3/8. Il tema inizia con Mi5–Re diesis5 in levare; i gruppi veloci sono semicrome, non terzine.",
    "La sinistra arpeggia La–Mi–La oppure Mi–Sol diesis–Si. Le pause scritte separano le due mani: studiale lentamente prima di unirle.",
    "La prima sezione viene ripetuta con il primo e il secondo finale sviluppati in sequenza. Seguono la breve sezione centrale del video e il ritorno conclusivo del tema.",
    "Il metronomo dell'app conta semiminime: 28 BPM corrispondono a 56 crome al minuto. Puoi regolare il tempo per lo studio.",
    "Le diteggiature sono proposte per lo studio. Il pedale espressivo indicato nello spartito non è automatizzato dal lettore.",
  ],
  parts: [
    section(1, "1 · Tema: prima frase", [pickup(), ...themeFirst()], ["Alterna Mi e Re diesis con dita leggere. La sinistra entra dopo la prima battuta completa di sole semicrome della destra."], true),
    section(2, "2 · Tema: primo finale", [...themeSecond(), firstEnding()], ["Il primo finale dura due crome; il levare della ripetizione completa il movimento successivo."]),
    section(3, "3 · Ripetizione: prima frase", [pickup(), ...themeFirst()], ["Ripeti lo stesso tema, mantenendo regolare la successione delle semicrome."], true),
    section(4, "4 · Secondo finale", [...themeSecond(), secondEnding()], ["Dopo il La, la destra sale Si–Do–Re per preparare la sezione centrale."]),
    section(5, "5 · Sezione centrale", middle(), ["Le note puntate durano tre semicrome. Prepara lo spostamento della mano dopo ogni nota lunga.", "Nell'ultima battuta la sinistra porta il Mi attraverso tre ottave, fino al Mi4."]),
    section(6, "6 · Ponte e richiamo del tema", bridge(), ["La sinistra suona Mi5, poi la destra risponde su Mi5 e Mi6. Rispetta l'alternanza delle mani.", "Le ripetizioni Mi–Re diesis riportano al tema iniziale."]),
    section(7, "7 · Ritorno del tema", [aAnswer(), eAnswer(), highAnswer()], ["Torna agli arpeggi di La minore e Mi maggiore della prima sezione."]),
    section(8, "8 · Conclusione", conclusion(), ["Il finale del video chiude con Do4–La4 alla destra e La2 alla sinistra. Lascia risuonare l'accordo conclusivo."]),
  ],
};
