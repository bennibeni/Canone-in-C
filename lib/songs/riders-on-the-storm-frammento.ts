import type { Measure, Part, Song } from "../score";

// Solo le sei battute dell'immagine fornita. Il segno 8va copre la battuta 2.
const bass = "E2:2 B2:2 G2:2 B2:2 E2:2 A2:2 C#3:2 A2:2";
const bassFingers = "5 1 3 1 5 2 1 2";
const descendingFingers = "5 3 4 2 5 3 4 2 5 3 4 2 5 3 4 2";
const rapid = (rh: string, rf = descendingFingers): Measure => ({
  chords: [], rh, rf, lh: bass, lf: bassFingers,
});
const accompaniment = (): Measure => ({
  chords: ["Em", "D"], chordOffsets: [0, 12],
  rh: "G3+B3+E4:12 F#3+A3+D4:4", rf: "1/2/5 1/2/5",
  lh: bass, lf: bassFingers,
});
const section = (id: number, title: string, firstMeasure: number, measures: Measure[], tips: string[]): Part => ({
  id, title, firstMeasure, measures, tips, tempo: 102,
  subtitle: "Frammento dallo spartito fornito · entrambe le mani",
  focus: `Battute ${firstMeasure}–${firstMeasure + measures.length - 1}`,
});

export const ridersOnTheStormFrammento: Song = {
  slug: "riders-on-the-storm-frammento",
  title: "Riders on the Storm · frammento",
  composer: "The Doors",
  collection: "spartiti",
  credit: "Trascrizione delle sole sei battute nell'immagine fornita; diteggiature proposte per lo studio",
  mode: "minor", baseKey: "G", videoKey: "G", beats: 4,
  progression: ["Em", "D"],
  progressionLabel: "gli accordi scritti nelle battute 5–6",
  links: [{ label: "Spartito originale · frammento fornito", url: "/scores/riders-on-the-storm-frammento.png" }],
  fullTips: [
    "Trascrizione limitata alle sei battute visibili nell'immagine. Nessuna prosecuzione è aggiunta dopo la battuta 6.",
    "La prima battuta reca una corona e l'indicazione di pioggia e tuono: nel lettore è una battuta di pausa, senza effetti sonori. Puoi prolungarla fermando la riproduzione.",
    "Il segno 8va della battuta 2 è realizzato nelle altezze effettive: la prima nota suona Si6. La battuta 3 torna al registro scritto e parte dal La5.",
    "Il basso ripete Mi2–Si2–Sol2–Si2–Mi2–La2–Do diesis3–La2 in crome; la destra scende in semicrome prima degli accordi di Mim e Re.",
    "Tempo della fonte: semiminima = 102, in 4/4. Le indicazioni dim. e p guidano l'esecuzione espressiva; le diteggiature sono proposte per lo studio.",
  ],
  parts: [
    section(1, "1 · Effetti e prima discesa", 1, [
      { chords: [], rh: "r:16", lh: "r:16" },
      rapid("B6:1 G6:1 A6:1 F#6:1 G6:1 E6:1 F#6:1 D6:1 E6:1 C#6:1 D6:1 B5:1 C#6:1 A5:1 B5:1 G5:1"),
    ], ["La battuta 1 è silenziosa nel lettore. La discesa inizia nella seconda battuta, un'ottava sopra lo scritto.", "Studia i gruppi di quattro semicrome lentamente, sopra il basso in crome regolari."]),
    section(2, "2 · Discesa e raccordo", 3, [
      rapid("A5:1 F#5:1 G5:1 E5:1 F#5:1 D5:1 E5:1 C#5:1 D5:1 B4:1 C#5:1 A4:1 B4:1 G4:1 A4:1 F#4:1"),
      rapid("G4:1 E4:1 F#4:1 D4:1 E4:1 C#4:1 D4:1 B3:1 C#4:2 A3:4 F#3+A3+D4:2", "5 3 4 2 5 3 4 2 3 1 1/2/5"),
    ], ["La battuta 3 scende dal La5 al Fa diesis4 nel registro scritto.", "Nella battuta 4 le semicrome lasciano posto a una croma, una semiminima e all'accordo di Re: Fa diesis3–La3–Re4."]),
    section(3, "3 · Accordi sul basso", 5, [accompaniment(), accompaniment()], [
      "La destra tiene Sol3–Si3–Mi4 per tre tempi e passa a Fa diesis3–La3–Re4 sul quarto tempo.",
      "Mantieni invariato il riff della sinistra nelle due battute: l'immagine termina qui.",
    ]),
  ],
};
