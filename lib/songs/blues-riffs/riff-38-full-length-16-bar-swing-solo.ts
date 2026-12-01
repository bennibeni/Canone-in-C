// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 38: Full-Length 16-Bar Swing Solo.
// Trascritto dal libro per uso personale. Note legate: «_» dopo la nota (vedi lib/score.ts).
import type { Song } from "../../score";

export const r38_full_length_16_bar_swing_solo: Song = {
  slug: "riff-38-full-length-16-bar-swing-solo",
  title: "38 · Full-Length 16-Bar Swing Solo",
  composer: "Ed Baker",
  credit: "Esempio 38 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["G7", "C7", "F7", "C7", "G7", "F7", "C7"],
  fullTips: ["Dal libro: Questo assolo completo inizia e finisce con due tag diversi. Osserva come la linea di basso passa da un pattern a una linea che cammina per decime. La tua sinistra deve essere abbastanza indipendente da spostare la parte. Il walk-up della battuta 8 funziona bene come riempitivo, perché cambia la tessitura.", "Un assolo completo che mette insieme molti lick del libro: il lick sul V dell'esempio 37, il turnaround dell'esempio 22, le terze bemolli che scivolano e il turnaround finale.", "La sinistra cambia continuamente: pattern boogie (fondamentale + quinta/sesta/settima), basso che cammina (Do–Mi–Fa–Fa♯), decime spezzate.", "Attento alle legature oltre la stanghetta (battute 1–2, 2–3, 10–11, 14–15): la nota legata non si ribatte. Le barrette sui bicordi della battuta 10 indicano il tremolo."],
  parts: [
    {
      id: 1,
      title: "Battute 1–4",
      subtitle: "Sol7 → Do → Sol7",
      focus: "Battute 1–4",
      tempo: 76,
      firstMeasure: 1,
      tips: ["Battute 1–2: il lick sul Sol dell'esempio 37, ripetuto con una variazione.", "Battuta 4: dopo La♭7 → Sol7 le ottave salgono Sol–La–Do–Mi♭–Mi verso il Do7."],
      measures: [
        { chords: ["G7"], rh: "r:2 G4:2 [Eb5+G5 E5+G5 A4+F5+A5]:4 [G4+Eb5+G5:1 E5:1 Eb5:2 G4:2]:4 Gb4+Eb5+G5:2 F4_+D5_+F5_:2", rf: "1 3/5 3/5 1/3/5 1/2/5 3 2 1 1/3/5 1/3/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+F3:2 G2+F3:2 G2+E3:2 G2+E3:2", rh2: "r:4 G4:2 r:2 r:8", rf2: "1" },
        { chords: ["G7"], rh: "F4+D5+F5:2 A4:2 [A5 G4 G5]:4 [Eb5 D5 C5 G4:3]:4 F4+C5:2 Eb4+C5_:2", rf: "1/3/5 1 5 1 5 3 3 2 1 2/5 2/5", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+F3:2 G2+F3:2 G2+E3:2 G2+E3:2" },
        { chords: ["C", "C7/E", "F", "F#\u00b0"], rh: "E4+C5:2 C4:2 [r Gb4~G4+Bb4+C5 C4]:4 [F4+A4+C5 C4 F4+A4+C5]:4 [r Eb4+Gb4+C5 C4]:4", rf: "2/5 1 3/4/5 1 2/4/5 1 2/4/5 2/3/5 1", lh: "C2:2 C2:2 E2:2 E2:2 F2:2 F2:2 F#2:2 F2:2" },
        { chords: ["C/G", "Ab7 G7", "G7", "G7"], rh: "C4+E4+G4+C5:4 Gb3+C4+Eb4:2 F3+B3+D4:2 [r G4+G5 A4+A5]:4 [C5+C6 Eb5+Eb6 E5+E6]:4", lh: "G2:2 G2:2 Ab2:2 G2:6 G2:4" },
      ],
    },
    {
      id: 2,
      title: "Battute 5–8",
      subtitle: "Do7 → Fa7 → Do7",
      focus: "Battute 5–8",
      tempo: 76,
      firstMeasure: 5,
      tips: ["Battuta 8: il walk-up di cui parla il libro, con il basso che sale Do–Re–Re♯–Mi: cambia la tessitura e fa da riempitivo."],
      measures: [
        { chords: ["C7"], rh: "r:2 Gb5~C5+G5+C6:2 [r C5+F5+A5:2]:4 [G4+Eb5+G5:1 E5:1 C5:2 G4:2]:4 F4+C5:2 C4:2", rf: "1/3/5 1/2/4 1/3/5 3 2 1 2/5 1", lh: "C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2 C2+Bb2:2 C2+Bb2:2 C2+A2:2 C2+A2:2" },
        { chords: ["F7"], rh: "Ab4~Eb4+A4:2 C4+Eb4+C5:2 r:2 D4+F4+Bb4+D5:2 [r:2 C4+Eb4+Ab4:1 Eb4+A4:1]:4 [F4 C4 Eb4]:4", rf: "2/4 1/2/5 0/0/0/0 1/2/4 0/4 3 1 2", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2" },
        { chords: ["C7"], rh: "Bb3+E4:2 Bb3+G4:2 r:4 C4+G4+C5:4 [Gb4~C4+F4 Eb4 C4]:4", rf: "1/2 1/3 0/0/0 1/3 2 1", lh: "C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2 C2+Bb2:2 C2+Bb2:2 C2+A2:2 C2+A2:2" },
        { chords: ["C7 Dm7", "D#\u00b07 C7/E", "C7", "C7"], rh: "Bb3+C4+D4+E4:2 A3+C4+F4:2 A3+D#4+F#4:2 Bb3+E4+G4:2 r:2 G5:2 [G4 A4 C5+G5]:4", rf: "1/2/3/5 1/2/5 1/3/4 1/3/5 5 1 1 2/5", lh: "C2:2 D2:2 D#2:2 E2:6 C2:4" },
      ],
    },
    {
      id: 3,
      title: "Battute 9–12",
      subtitle: "Fa7 → Do7",
      focus: "Battute 9–12",
      tempo: 76,
      firstMeasure: 9,
      tips: ["Battuta 10: nel libro le prime note sono scritte un'ottava sotto con l'indicazione «8va»; qui sono già all'altezza reale."],
      measures: [
        { chords: ["F7"], rh: "D5~Eb5+A5:2 D5~Eb5+A5:2 [D5+A5:3 Eb5 D5 C5 A4:3]:4 C5+G5:2 D5+G5:2 r:4", rf: "3/5 3/5 2/5 3 3 2 1 2/5 3/5", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2" },
        { chords: ["F7"], rh: "r:2 G6_+Bb6_:2 [G6+Bb6:1 F6+A6:2]:4 Eb6+G6*:2 G5:2 F5+D6:2 C5+E5*_:2", rf: "3/5 3/5 2/4 3/5 1 2/5 2/4", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2" },
        { chords: ["C7"], rh: "C5+E5*:2 G4:2 F4+D5:4 Eb4~C4+E4:2 C5:2 r:4", rf: "2/4 1 2/5 1/2 5", lh: "C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2 C2+Bb2:2 C2+Bb2:2 C2+A2:2 C2+A2:2" },
        { chords: ["C7"], rh: "r:2 C5+G5+C6:2 r:4 C5+G5+C6:2 Bb4_+G5_+Bb5_:2 [Bb4+G5+Bb5:1 A4+F5+A5:2]:4", lh: "C2+G2:2 C2+G2:2 C2+A2:2 C2+A2:2 C2+Bb2:2 C2+Bb2:2 C2+A2:2 C2+A2:2" },
      ],
    },
    {
      id: 4,
      title: "Battute 13–16",
      subtitle: "Sol7 → Fa7 → Do",
      focus: "Battute 13–16",
      tempo: 76,
      firstMeasure: 13,
      tips: ["Battuta 15: lo stesso turnaround dell'inizio, con la terzina veloce Sol–La♭–La.", "Finale: Do7 tenuto sopra la decima Do–Mi della sinistra."],
      measures: [
        { chords: ["G7"], rh: "Eb5~G4+E5+G5:4 Eb5~G4+E5+G5:2 G4:2 [G4+E5+G5 A4+F5+A5 r]:4 r:2 [G4 G#4 A4]:2", rf: "1/3/5 1/3/5 0 0/0/0 0/0/0 1 2 2", lh: "G2+D3:2 G2+D3:2 G2+E3:2 G2+E3:2 G2+F3:2 G2+F3:2 G2+E3:2 G2+E3:2" },
        { chords: ["F7"], rh: "[G4+Eb5 C5 F4+D5]:4 [C5 F4+D5 C5]:4 [G4+Eb5:3 D5 C5 A4 Eb4_:3]:4 Eb4:2 E4_:2", rf: "1/5 3 1/4 3 1/4 3 1/5 4 3 2 1 1 1", lh: "F2+C3:2 F2+C3:2 F2+D3:2 F2+D3:2 F2+Eb3:2 F2+Eb3:2 F2+D3:2 F2+D3:2" },
        { chords: ["C", "C7/E", "Bb/F", "F#\u00b0"], rh: "[E4:3 G4 Ab4 A4 C5:3]:4 [G4+Eb5 C5 G4+Eb5]:4 [F4 Bb4+D5 F4]:4 [F#4+A4+C5 C4 D#4+F#4+C5]:4", rf: "0 1 2 2 3 1/5 3 1/5 1 2/4 1 2/3/5 1 2/3/5", lh: "C2:2 C2:2 E2:2 E2:2 F2:2 F2:2 F#2:2 F2:2" },
        { chords: ["C/G", "Dm C7", "C7", "C7"], rh: "C4+E4+G4+C5:4 C4+F4+C5:2 Bb3+E4+G4+C5:10", rf: "0/0/0/0 1/2/5 1/2/3/5", lh: "G2:2 F2:2 D2+F3:2 C2+E3:10" },
      ],
    },
  ],
};
