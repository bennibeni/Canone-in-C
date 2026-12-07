import type { Song } from "../score";

// Le due immagini fornite mostrano lo stesso estratto di dodici battute.
// Solo melodia e sigle originali: la fonte non scrive una mano sinistra.
export const noWomanNoCrySpartito: Song = {
  slug: "no-woman-no-cry-spartito",
  title: "No Woman, No Cry (spartito)",
  composer: "Vincent Ford",
  collection: "spartiti",
  credit: "Brano reso celebre da Bob Marley. Estratto di 12 battute trascritto dalle immagini fornite, che riproducono la stessa pagina. Melodia e sigle originali; nessuna mano sinistra o diteggiatura nella fonte. Tempo di studio indicativo.",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  beats: 4,
  progression: ["C", "G", "Am", "F"],
  progressionLabel: "il giro dello spartito",
  fullTips: [
    "La fonte contiene il ritornello e l'inizio della strofa, non il brano completo.",
    "Suona la melodia con la destra; la sinistra rimane in pausa. Gli accordi cambiano ogni due movimenti.",
    "Il segno To Coda è presente alla fine della battuta 7, ma la coda non è nelle immagini: questo estratto prosegue in ordine fino alla battuta 12.",
  ],
  parts: [
    {
      id: 1,
      title: "Ritornello",
      subtitle: "No woman, no cry",
      focus: "Battute 1–8",
      tempo: 76,
      firstMeasure: 1,
      tips: [
        "Entra dopo una pausa di semiminima: Do, Si, Do, Si, La.",
        "Le battute 2, 4 e 8 sono pause complete. Continua a contare quattro movimenti.",
        "Le risposte salgono fino al Fa5, poi tornano al Do5.",
      ],
      measures: [
        { chords: ["C", "G"], rh: "r:4 C5:4 B4:2 C5:2 B4:2 A4:2", lh: "r:16" },
        { chords: ["Am", "F"], rh: "r:16", lh: "r:16" },
        { chords: ["C", "F"], rh: "r:4 E5:4 F5:2 E5:2 F5:2 C5:2", lh: "r:16" },
        { chords: ["C", "G"], rh: "r:16", lh: "r:16" },
        { chords: ["C", "G"], rh: "r:4 C5:4 B4:2 D5:2 C5:4", lh: "r:16" },
        { chords: ["Am", "F"], rh: "A4:4 r:4 r:8", lh: "r:16" },
        { chords: ["C", "F"], rh: "r:4 E5:4 F5:2 E5:2 F5:2 C5:2", lh: "r:16" },
        { chords: ["C", "G"], rh: "r:16", lh: "r:16" },
      ],
    },
    {
      id: 2,
      title: "Inizio della strofa",
      subtitle: "Said, I remember",
      focus: "Battute 9–12",
      tempo: 76,
      firstMeasure: 9,
      tips: [
        "Dopo la pausa iniziale suona due Mi5 e due Sol5, poi torna al Mi5.",
        "Nella battuta 11 mantieni regolari le quattro crome sul Mi5.",
        "L'estratto termina con Re5, Do5 e una pausa di minima; la continuazione non è nelle immagini.",
      ],
      measures: [
        { chords: ["C", "G"], rh: "r:4 E5:2 E5:2 G5:2 G5:2 E5:4", lh: "r:16" },
        { chords: ["Am", "F"], rh: "E5:2 E5:2 E5:2 C5:2 A4:4 r:4", lh: "r:16" },
        { chords: ["C", "G"], rh: "E5:2 E5:2 E5:2 E5:2 D5:4 E5:2 B4:2", lh: "r:16" },
        { chords: ["Am", "F"], rh: "D5:4 C5:4 r:8", lh: "r:16" },
      ],
    },
  ],
};
