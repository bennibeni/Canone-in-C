// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 22: Turnaround #1.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r22_turnaround_1: Song = {
  slug: "riff-22-turnaround-1",
  title: "22 · Turnaround #1",
  composer: "Ed Baker",
  credit: "Esempio 22 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "C7", "F", "F#\u00b07", "G7#5"],
  fullTips: ["Dal libro: Un turnaround molto usato. Osserva la salita armonica verso l'accordo di V. Aumentare l'accordo di V (alzando la quinta di un semitono) è comune e funziona benissimo nelle ballad e nelle introduzioni.", "Il Do acuto resta in cima a ogni accordo mentre il basso sale Do–Mi–Fa–Fa♯–Sol: è la «salita armonica» verso il V.", "Ultimo accordo: Sol7 con la quinta aumentata (Re♯ scritto Mi♭); il pollice prende insieme Fa e Sol."],
  parts: [
    {
      id: 1,
      title: "Il turnaround",
      subtitle: "Do → Sol7♯5",
      focus: "Battute 1–2",
      tempo: 72,
      firstMeasure: 1,
      tips: ["La♭7 → Sol7♯5: tutte le voci scendono di semitono o restano ferme.", "Il Sol7♯5 è legato alla minima: tienilo fino alla fine della battuta."],
      measures: [
        { chords: ["C", "C7", "F", "F#\u00b07"], rh: "C4+E4+G4+C5:4 C4+G4+Bb4+C5:4 C4+F4+A4+C5:4 C4+D#4+F#4+C5:4", rf: "1/2/3/5 1/3/4/5 1/2/4/5 1/2/3/5", lh: "C2:4 E2:4 F2:4 F#2:4", lf: "5 3 1 2" },
        { chords: ["C/G", "Ab7", "G7#5", "G7#5"], rh: "C4+E4+G4+C5:4 Gb3+C4+Eb4+Ab4:2 F3+G3+B3+Eb4+G4:10", rf: "1/2/3/5 1/2/3/5 1/1/2/3/5", lh: "G2:4 Ab2:2 G2:10", lf: "1 2 1" },
      ],
    },
  ],
};
