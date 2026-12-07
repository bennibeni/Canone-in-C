import type { Measure, Song } from "../score";

const bar = (chords: string[], rh: string): Measure => ({ chords, rh, lh: "r:16" });

// Immagine 1 seguita dall'immagine 2: 24 battute, senza ripetizioni scritte.
export const comeTogetherSpartito: Song = {
  slug: "come-together-spartito",
  title: "Come Together (spartito)",
  composer: "John Lennon / Paul McCartney",
  collection: "spartiti",
  credit: "Melodia e sigle trascritte dalle due immagini fornite. Nessun accompagnamento o diteggiatura aggiunti; tempo di studio indicativo.",
  mode: "minor",
  baseKey: "F",
  videoKey: "F",
  beats: 4,
  progression: ["Dm", "A", "G", "Bm", "G", "A", "Dm"],
  progressionLabel: "gli accordi dello spartito",
  fullTips: [
    "Centro tonale: Re minore. La destra suona la melodia; la sinistra rimane in pausa, come nella fonte.",
    "Mantieni regolari le crome e rispetta le pause che separano le frasi.",
    "Sul Si minore compaiono due Fa diesis; torna alle note naturali nella battuta successiva.",
  ],
  parts: [
    {
      id: 1,
      title: "Prima strofa",
      subtitle: "Here come old flat-top",
      focus: "Battute 1–8",
      firstMeasure: 1,
      tempo: 84,
      tips: [
        "La prima frase comincia dopo una pausa di croma, sul Fa5.",
        "Nelle battute 5 e 6 passa al Mi5; la battuta 7 contiene otto Fa5 di croma.",
      ],
      measures: [
        bar(["Dm"], "r:2 F5:2 F5:2 F5:2 F5:2 D5:2 C5:2 D5:2"),
        bar(["Dm"], "r:4 F5:2 F5:2 F5:2 D5:2 C5:2 D5:2"),
        bar(["Dm"], "r:4 F5:2 F5:2 F5:2 D5:2 C5:2 D5:2"),
        bar(["Dm"], "r:4 F5:2 D5:2 F5:2 D5:2 C5:2 D5:2"),
        bar(["A"], "r:4 E5:4 E5:4 r:4"),
        bar(["A"], "E5:4 D5:4 E5:4 r:4"),
        bar(["G"], "F5:2 F5:2 F5:2 F5:2 F5:2 F5:2 F5:2 F5:2"),
        bar(["G"], "F5:2 F5:2 F5:4 F5:4 r:4"),
      ],
    },
    {
      id: 2,
      title: "Passaggio strumentale",
      subtitle: "Il motivo in Re minore",
      focus: "Battute 9–10",
      firstMeasure: 9,
      tempo: 84,
      tips: ["Dopo la pausa, suona Sol4 e La4 di croma, poi Fa5 e Re5 di semiminima."],
      measures: [
        bar(["Dm"], "r:4 G4:2 A4:2 F5:4 D5:4"),
        bar(["Dm"], "r:4 G4:2 A4:2 F5:4 D5:4"),
      ],
    },
    {
      id: 3,
      title: "Seconda strofa",
      subtitle: "He wear no shoeshine",
      focus: "Battute 11–18",
      firstMeasure: 11,
      tempo: 84,
      tips: [
        "La prima frase riprende il ritmo della strofa precedente.",
        "Nella battuta 15 entra dopo una pausa di croma; nella 16 parti subito sul Mi5.",
        "La battuta 18 termina con due Re5 di croma che preparano il ritornello.",
      ],
      measures: [
        bar(["Dm"], "r:2 F5:2 F5:2 F5:2 F5:2 D5:2 C5:2 D5:2"),
        bar(["Dm"], "r:4 F5:2 D5:2 F5:2 D5:2 C5:2 D5:2"),
        bar(["Dm"], "r:4 F5:2 D5:2 F5:2 D5:2 C5:2 D5:2"),
        bar(["Dm"], "r:4 F5:2 D5:2 F5:2 D5:2 C5:2 D5:2"),
        bar(["A"], "r:2 E5:2 E5:2 D5:2 E5:4 r:4"),
        bar(["A"], "E5:4 E5:2 D5:2 E5:4 r:4"),
        bar(["G"], "F5:2 F5:2 F5:2 F5:2 F5:2 F5:2 F5:2 F5:2"),
        bar(["G"], "F5:2 F5:2 F5:4 F5:4 D5:2 D5:2"),
      ],
    },
    {
      id: 4,
      title: "Ritornello e finale",
      subtitle: "Come together, right now",
      focus: "Battute 19–24",
      firstMeasure: 19,
      tempo: 84,
      tips: [
        "Sul Si minore suona La5 di semiminima, Fa diesis5 di minima e Fa diesis5 di semiminima.",
        "La battuta 20 passa da Sol a La: Mi5, Re5, pausa, poi Si4 e Re5 di croma.",
        "Dopo due battute strumentali ritorna la frase finale; chiudi con Re5 e le pause scritte.",
      ],
      measures: [
        bar(["Bm"], "A5:4 F#5:8 F#5:4"),
        bar(["G", "A"], "E5:4 D5:4 r:4 B4:2 D5:2"),
        bar(["Dm"], "D5:4 G4:2 A4:2 F5:4 D5:4"),
        bar(["Dm"], "r:4 G4:2 A4:2 F5:4 D5:4"),
        bar(["Dm"], "r:4 F5:2 F5:2 E5:4 D5:4"),
        bar(["Dm"], "D5:4 r:4 r:8"),
      ],
    },
  ],
};
