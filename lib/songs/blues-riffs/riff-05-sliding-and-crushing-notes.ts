// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 5: Sliding Notes And Crushing Notes.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r05_sliding_and_crushing_notes: Song = {
  slug: "riff-05-sliding-and-crushing-notes",
  title: "5 · Sliding Notes And Crushing Notes",
  composer: "Ed Baker",
  credit: "Esempio 5 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "F"],
  fullTips: ["Dal libro: Le note scivolate e schiacciate permettono al pianista di raggiungere la terza e la quinta bemolle, parte essenziale del suono blues. L'acciaccatura schiacciata va lasciata mentre si tiene l'altra nota. Scivolate e schiacciate si possono suonare a varie velocità. Inserisci la terza e la quinta bemolle nell'esempio precedente: a volte puoi scegliere se scivolare o schiacciare la quinta bemolle, e il fraseggio cambia. Prova entrambe ed esercitati in tutte le tonalità.", "Con le note «scivolate» e «schiacciate» il pianista raggiunge la terza e la quinta bemolle, i suoni tipici del blues: l'acciaccatura (Mi♭, Sol♭, La♭, Si) si lascia subito, tenendo la nota principale.", "Il libro propone due modi per la quinta bemolle: scivolare con lo stesso dito (slide, 3 → 3) o schiacciare con un dito vicino (crush, 2 → 3). Provali entrambi e in tutte le tonalità."],
  parts: [
    {
      id: 1,
      title: "Le acciaccature",
      subtitle: "Do e Fa",
      focus: "Battute 1–2",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Battuta 1: Mi♭ → Mi sull'accordo di Do (dito 2 sull'acciaccatura), Sol♭ → Sol sul Do7. Battuta 2: La♭ → La e Si → Do sul Fa.", "Le acciaccature sono scritte prima dell'attacco: l'accordo cade comunque a tempo."],
      measures: [
        { chords: ["C", "F/C", "C7", "F/C"], rh: "Eb4~C4+E4+C5:2 C4+E4+C5:2 C4+F4+C5:2 C4+F4+C5:2 Gb4~C4+G4+C5:2 C4+G4+C5:2 C4+F4+C5:2 C4+F4+C5:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "C3+G3:2 C3+G3:2 C3+A3:2 C3+A3:2 C3+Bb3:2 C3+Bb3:2 C3+A3:2 C3+A3:2", lf: "5/2 5/2 5/1 5/1 5/1 5/1 5/1 5/1" },
        { chords: ["F", "Bb/F", "F7", "Bb/F"], rh: "Ab3~A3+C4+F4:2 A3+C4+F4:2 Bb3+D4+F4:2 Bb3+D4+F4:2 B3~A3+C4+F4:2 A3+C4+F4:2 Bb3+D4+F4:2 Bb3+D4+F4:2", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5 1/3/5 1/2/5 1/2/5", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1" },
      ],
    },
  ],
};
