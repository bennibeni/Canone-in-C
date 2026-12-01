// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 37: V-Chord Lick.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r37_v_chord_lick: Song = {
  slug: "riff-37-v-chord-lick",
  title: "37 · V-Chord Lick",
  composer: "Ed Baker",
  credit: "Esempio 37 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["G", "C", "F", "G"],
  fullTips: ["Dal libro: Un uso comune di questo lick sull'accordo di V. Allen Toussaint e Katie Webster usano questo tipo di riff sia come introduzione sia per arrivare al turnaround.", "Battute 1–2: sul Sol la destra tiene il Sol col pollice e sopra fa Mi♭/Sol → Mi/Sol → Fa/La, la terza bemolle che sale.", "Battute 3–4: lo stesso turnaround dell'esempio 22 (Do, Do7/Mi, Fa, Fa♯°7) fino al Sol."],
  parts: [
    {
      id: 1,
      title: "Il lick",
      subtitle: "Sol",
      focus: "Battute 1–2",
      tempo: 76,
      firstMeasure: 1,
      tips: ["Il Sol grave della prima terzina resta tenuto (seconda voce) mentre sopra il Mi♭ sale a Mi."],
      measures: [
        { chords: ["G"], rh: "r:2 G4:2 [Eb5+G5 E5+G5 A4+F5+A5]:4 [G4+Eb5+G5:1 E5:1 Eb5:2 G4:2]:4 Gb4+Eb5+G5:2 F4_+D5_+F5_:2", rf: "1 3/5 3/5 1/3/5 1/2/5 3 2 0 1/3/5 1/3/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1", rh2: "r:4 G4:2 r:2 r:8", rf2: "1" },
        { chords: ["G"], rh: "F4+D5+F5:2 G4:2 [Eb5+G5 E5+G5 A4+F5+A5]:4 [G4+G5:3 Eb5 D5 C5 G4:3]:4 F4+C5:2 Eb4~C4_+E4_+C5_:2", rf: "1/3/5 1 3/5 3/5 1/3/5 1/5 3 3 2 1 2/5 1/2/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2", lf: "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1", rh2: "r:4 G4:2 r:2 r:8", rf2: "1" },
      ],
    },
    {
      id: 2,
      title: "Il turnaround",
      subtitle: "Do → Sol",
      focus: "Battute 3–4",
      tempo: 76,
      firstMeasure: 3,
      tips: ["Il basso sale Do–Mi–Fa–Fa♯–Sol sotto accordi con il Do sempre in cima."],
      measures: [
        { chords: ["C", "C7/E", "F", "F#\u00b07"], rh: "C4+E4+C5:4 C4+G4+Bb4+C5:4 C4+F4+A4+C5:4 C4+D#4+F#4+C5:4", rf: "1/2/5 1/3/4/5 1/2/4/5 1/2/3/5", lh: "C2:2 C2:2 E2:2 E2:2 F2:2 F2:2 F#2:2 F2:2" },
        { chords: ["C/G", "G", "G", "G"], rh: "[C4+E4+G4+C5:1 G3+G4:2]:4 G3+G4:2 G3+G4:10", rf: "1/2/3/5 1/5 1/5 1/5", lh: "G2:2 G2:2 G2:2 G2:10" },
      ],
    },
  ],
};
