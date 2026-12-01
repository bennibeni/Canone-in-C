// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 25: Pentatonic Turnaround #1.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r25_pentatonic_turnaround_1: Song = {
  slug: "riff-25-pentatonic-turnaround-1",
  title: "25 · Pentatonic Turnaround #1",
  composer: "Ed Baker",
  credit: "Esempio 25 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "Bb",
  baseKey: "Bb",
  progression: ["F", "Bb", "F"],
  fullTips: ["Dal libro: Dr. John è uno dei tanti artisti di New Orleans che usano questo turnaround pentatonico. Si suona con le crome dritte. Nota come la linea di basso ti porta dall'accordo di V a quello di I e poi di nuovo giù fino al V. L'ultima battuta ha un bel sapore sincopato New Orleans.", "Crome dritte, niente swing. La destra suona tutto in ottave: la scala pentatonica sale Fa–Sol–Si♭–Do–(Re♭)–Re e poi ridiscende cromaticamente.", "Ultima battuta: Fa in ottava sincopato, con la legatura che porta la nota oltre il movimento («sapore New Orleans»)."],
  parts: [
    {
      id: 1,
      title: "Il turnaround",
      subtitle: "Fa → Si♭ → Fa",
      focus: "Battute 1–4",
      tempo: 88,
      firstMeasure: 1,
      tips: ["Battuta 2: il basso sale Fa–Sol–La♭–La verso il Si♭ (dal V al I).", "Battuta 3: il basso scende di semitono in semitono (Si♭–La♭–Sol–Sol♭) e riporta al Fa."],
      measures: [
        { chords: ["F"], rh: "F4+F5:2 F4+F5:2 F4+F5:2 F4+F5:2 G4+G5:2 F4+F5:6", lh: "F2:2 F3:2 F2:2 F3:2 F2:2 F3:2 F2:2 F3:2" },
        { chords: ["F"], rh: "F4+F5:2 G4+G5:2 Bb4+Bb5:2 C5+C6:2 Db5+Db6:2 D5+D6:2 F4+F5:2 G4+G5:2", lh: "F2:2 F3:2 G2:2 G3:2 Ab2:2 Ab3:2 A2:2 A3:2" },
        { chords: ["Bb", "Bb7/Ab", "Eb/G", "Ebm/Gb"], rh: "Bb4+Bb5:2 Bb4+Bb5:2 Db5+Db6:2 Bb4+Bb5:2 Db5+Db6:2 D5+D6:2 F4+F5:2 G4+G5:2", lh: "Bb2:2 Bb3:2 Ab2:2 Ab3:2 G2:2 G3:2 Gb2:2 Gb3:2" },
        { chords: ["Bb/F", "F"], rh: "Bb4+Bb5:2 F4+F5:1 F4+F5:2 F4+F5:11", lh: "F2:2 F3:2 F2:2 F3:2 F2:2 F3:2 F2:2 F3:2" },
      ],
    },
  ],
};
