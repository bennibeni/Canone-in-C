// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 24: Turnaround #3.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r24_turnaround_3: Song = {
  slug: "riff-24-turnaround-3",
  title: "24 · Turnaround #3",
  composer: "Ed Baker",
  credit: "Esempio 24 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "C7/Bb", "A\u00b07", "Ab\u00b07", "G7"],
  fullTips: ["Dal libro: Un altro turnaround comune: terze parallele che scendono nella destra mentre la sinistra cammina cromaticamente. Tutto questo movimento ti spinge verso l'accordo di I. La nota in alto è sempre un Do.", "Terze parallele che scendono (Mi/Sol, Mi♭/Sol♭, Re/Fa) con il Do sempre in cima, mentre la sinistra scende cromaticamente Si♭–La–La♭–Sol."],
  parts: [
    {
      id: 1,
      title: "Il turnaround",
      subtitle: "Do → Sol7",
      focus: "Battute 1–2",
      tempo: 72,
      firstMeasure: 1,
      tips: ["Ogni terzina: bicordo (2-3), Do col 5, bicordo.", "Fine: La♭7 → Sol7 come nel Turnaround #1, con il Sol del basso legato."],
      measures: [
        { chords: ["C", "C7/Bb", "A\u00b07", "Ab\u00b07"], rh: "r:4 [E4+G4 C5 E4+G4]:4 [Eb4+Gb4 C5 Eb4+Gb4]:4 [D4+F4 C5 D4+F4]:4", rf: "2/3 5 2/3 2/3 5 2/3 1/2 5 1/2", lh: "C2:4 Bb3:2 Bb3:2 A3:2 A3:2 Ab3:2 A3:2", lf: "0 2 0 1 0 2 0" },
        { chords: ["C/G", "Ab7", "G7", "G7"], rh: "C4+E4:4 Gb3+C4+Eb4:2 F3+B3+D4:10", rf: "1/2 0/0/0 0/0/0", lh: "G3:4 Ab2:2 G2:10", lf: "1 0 0" },
      ],
    },
  ],
};
