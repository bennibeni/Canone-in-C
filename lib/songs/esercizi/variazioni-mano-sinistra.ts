// Cinque variazioni per la mano sinistra sull'accordo di Do, dal video
// «5 simple left hand variations you can add to any piece». Note ricavate dall'audio del video.
import type { Song } from "../../score";

export const variazioniManoSinistra: Song = {
  slug: "variazioni-mano-sinistra",
  title: "5 variazioni per la mano sinistra",
  composer: "Esercizio",
  credit: "Dal video «5 simple left hand variations you can add to any piece»; note ricavate dall'audio, diteggiature proposte (il video non le indica)",
  collection: "esercizi",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C"],
  fullTips: [
    "Cinque modi di muovere la mano sinistra sotto un accordo, da usare in qualunque brano. Qui sono tutti sull'accordo di Do: ogni variazione è una battuta di otto crome dritte, ripetuta due volte e chiusa sul Do grave.",
    "Per usarle in un brano, sposta lo stesso disegno sulla fondamentale di ogni accordo (sul Fa: Fa–Do–Fa–La–Do…).",
    "Diteggiatura: quando il disegno sale oltre il pollice, il 3 passa sopra il pollice; scendendo, il pollice passa sotto il 3. Così la mano non salta e il legato resta continuo.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · La quinta e poi l'accordo",
      subtitle: "5th to the chord",
      focus: "Battute 1–3",
      tempo: 112,
      firstMeasure: 1,
      tips: ["Fondamentale e quinta, poi l'arpeggio dell'accordo che sale fino al Sol e torna giù.", "La mano si apre dalla quinta all'accordo: lascia che il polso accompagni il movimento invece di allungare le dita."],
      measures: [
        { chords: ["C"], rh: "r:16", lh: "C3:2 G3:2 C4:2 E4:2 G4:2 E4:2 C4:2 G3:2", lf: "5 1 3 2 1 2 3 1" },
        { chords: ["C"], rh: "r:16", lh: "C3:2 G3:2 C4:2 E4:2 G4:2 E4:2 C4:2 G3:2", lf: "5 1 3 2 1 2 3 1" },
        { chords: ["C"], rh: "r:16", lh: "C3:16", lf: "5" },
      ],
    },
    {
      id: 2,
      title: "2 · Quinta e decima alternate",
      subtitle: "Alternate 5th and 10th",
      focus: "Battute 4–6",
      tempo: 112,
      firstMeasure: 4,
      tips: ["Dopo Do e Sol la mano salta alla decima (Mi4) e torna sul Sol: è il Sol3 a fare da perno.", "Le note ripetute sul Sol aiutano a tenere il tempo mentre la mano si allarga."],
      measures: [
        { chords: ["C"], rh: "r:16", lh: "C3:2 G3:2 E4:2 G3:2 C4:2 G4:2 E4:2 G3:2", lf: "5 5 2 5 3 1 2 5" },
        { chords: ["C"], rh: "r:16", lh: "C3:2 G3:2 E4:2 G3:2 C4:2 G4:2 E4:2 G3:2", lf: "5 5 2 5 3 1 2 5" },
        { chords: ["C"], rh: "r:16", lh: "C3:16", lf: "5" },
      ],
    },
    {
      id: 3,
      title: "3 · La quinta e la scala fino alla nona",
      subtitle: "5th to the 9 scale",
      focus: "Battute 7–9",
      tempo: 112,
      firstMeasure: 7,
      tips: ["Al posto dell'accordo, una piccola scala Do–Re–Mi: il Re è la nona di Do.", "Suona legato Do–Re–Mi–Re–Do, come una frase cantata."],
      measures: [
        { chords: ["C"], rh: "r:16", lh: "C3:2 G3:2 C4:2 D4:2 E4:2 D4:2 C4:2 G3:2", lf: "5 1 3 2 1 2 3 1" },
        { chords: ["C"], rh: "r:16", lh: "C3:2 G3:2 C4:2 D4:2 E4:2 D4:2 C4:2 G3:2", lf: "5 1 3 2 1 2 3 1" },
        { chords: ["C"], rh: "r:16", lh: "C3:16", lf: "5" },
      ],
    },
    {
      id: 4,
      title: "4 · Perno sulla decima e scala dalla dodicesima",
      subtitle: "Pivot off 10th and scale down from 12th",
      focus: "Battute 10–12",
      tempo: 112,
      firstMeasure: 10,
      tips: ["Dopo la quinta la mano va sulla decima (Mi4) e torna al Do4, poi salta alla dodicesima (Sol4) e scende per grado: Sol–Fa–Mi–Do.", "Il Fa è una nota di passaggio: suonalo leggero."],
      measures: [
        { chords: ["C"], rh: "r:16", lh: "C3:2 G3:2 E4:2 C4:2 G4:2 F4:2 E4:2 C4:2", lf: "5 5 2 3 1 2 3 4" },
        { chords: ["C"], rh: "r:16", lh: "C3:2 G3:2 E4:2 C4:2 G4:2 F4:2 E4:2 C4:2", lf: "5 5 2 3 1 2 3 4" },
        { chords: ["C"], rh: "r:16", lh: "C3:16", lf: "5" },
      ],
    },
    {
      id: 5,
      title: "5 · L'ottava e poi l'accordo",
      subtitle: "Octave to the chord",
      focus: "Battute 13–15",
      tempo: 112,
      firstMeasure: 13,
      tips: ["Ottava Do3–Do4, poi l'accordo di Do che sale fino al Do5 e ridiscende.", "È la variazione più ampia: due ottave in una battuta. Sposta la mano con il braccio."],
      measures: [
        { chords: ["C"], rh: "r:16", lh: "C3:2 C4:2 E4:2 G4:2 C5:2 G4:2 E4:2 C4:2", lf: "5 1 3 2 1 2 3 1" },
        { chords: ["C"], rh: "r:16", lh: "C3:2 C4:2 E4:2 G4:2 C5:2 G4:2 E4:2 C4:2", lf: "5 1 3 2 1 2 3 1" },
        { chords: ["C"], rh: "r:16", lh: "C3:16", lf: "5" },
      ],
    },
  ],
};
