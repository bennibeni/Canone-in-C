// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 30: Willie Tee–Type IV Approach.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r30_willie_tee_iv_approach: Song = {
  slug: "riff-30-willie-tee-iv-approach",
  title: "30 · Willie Tee–Type IV Approach",
  composer: "Ed Baker",
  credit: "Esempio 30 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "F"],
  fullTips: ["Dal libro: A Willie Tee piace avvicinarsi all'accordo di IV in questo modo. Nota l'accordo cromatico sul secondo movimento. È simile all'esempio 7: si arriva agli accordi da un semitono sopra e da un semitono sotto.", "Battuta 2: accordi a crome che si avvicinano al Fa di semitono, da sotto (Re♯/Fa♯) e da sopra (Do minore → Re minore), mentre il basso sale Do–Re–Re♯–Mi.", "Battuta 3: l'accordo di Fa è legato dentro la terzina; poi Si♭ → Si → Do nella voce interna."],
  parts: [
    {
      id: 1,
      title: "L'approccio",
      subtitle: "Do → Fa",
      focus: "Battute 1–3",
      tempo: 80,
      firstMeasure: 1,
      tips: ["Battuta 1: Fa e Sol♭ come acciaccature veloci verso il Sol, poi Sol♭ → Fa.", "Il terzo accordo della battuta 2 (La–Re♯–Fa♯) è l'«accordo cromatico sul secondo movimento» di cui parla il libro."],
      measures: [
        { chords: ["C"], rh: "r:4 F4,Gb4~C4+G4:2 C5:2 [Gb4~C4+F4 Eb4 C4]:4 F4:2 Eb4:2", rf: "1/3 5 1/3 2 1 3 2", lh: "C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2 C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2" },
        { chords: ["C"], rh: "G3+Bb3+C4+E4:2 A3+C4+F4:2 A3+D#4+F#4:2 B3+E4+G4:4 C4+Eb4+G4:2 A3+D4+F4:2 G3+C4+E4:2", rf: "1/2/3/5 1/2/5 1/3/4 1/3/5 2/3/5 1/3/5 1/2/4", lh: "C2:2 D2:2 D#2:2 E2:6 C2:4" },
        { chords: ["F"], rh: "Ab3~F3_+A3_+F4_:4 [F3+A3+F4:1 F3+Bb3+F4:2]:4 F3+B3+F4:2 F3+C4+F4:6", rf: "1/2/5 1/2/5 1/2/5 1/2/5 1/3/5", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2" },
      ],
    },
  ],
};
