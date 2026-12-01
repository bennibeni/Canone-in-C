// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 3: Suspensions.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r03_suspensions: Song = {
  slug: "riff-03-suspensions",
  title: "3 · Suspensions",
  composer: "Ed Baker",
  credit: "Esempio 3 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  progression: ["C", "Csus4", "Csus2", "Csus4/sus2", "F/C"],
  fullTips: ["Dal libro: Le sospensioni sono un modo comune di creare movimento senza andare da nessuna parte, e un ottimo modo di «far passare il tempo» su un solo accordo. Comprendono sus4, sus2, sus4/sus2 e la sospensione piena, che corrisponde all'accordo di IV grado in seconda inversione.", "Le sospensioni creano movimento restando sullo stesso accordo: sus4 (la terza sale alla quarta), sus2 (scende alla seconda), le due insieme e la «sospensione piena», cioè l'accordo di Fa in seconda inversione sopra il Do."],
  parts: [
    {
      id: 1,
      title: "Gli accordi",
      subtitle: "Do, sus4, sus2, sus4/sus2, Fa/Do",
      focus: "Battute 1–5",
      tempo: 60,
      firstMeasure: 1,
      tips: ["Tieni il Do grave nella sinistra e ascolta come cambia il colore muovendo solo le dita centrali della destra."],
      measures: [
        { chords: ["C"], rh: "C4+E4+G4:16", rf: "1/3/5", lh: "C3:16", lf: "5" },
        { chords: ["Csus4"], rh: "C4+F4+G4:16", rf: "1/4/5", lh: "C3:16", lf: "5" },
        { chords: ["Csus2"], rh: "C4+D4+G4:16", rf: "1/2/5", lh: "C3:16", lf: "5" },
        { chords: ["Csus4/sus2"], rh: "C4+D4+F4:16", rf: "1/2/4", lh: "C3:16", lf: "5" },
        { chords: ["F/C"], rh: "C4+F4+A4:16", rf: "1/3/5", lh: "C3:16", lf: "5" },
      ],
    },
  ],
};
