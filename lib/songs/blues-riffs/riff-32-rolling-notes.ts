// Ed Baker, «Blues Riffs for Piano» (Cherry Lane, 1995) — esempio 32: Rolling Notes.
// Trascritto dal libro per uso personale. Note legate tra battute diverse: ribattute.
import type { Song } from "../../score";

export const r32_rolling_notes: Song = {
  slug: "riff-32-rolling-notes",
  title: "32 · Rolling Notes",
  composer: "Ed Baker",
  credit: "Esempio 32 di «Blues Riffs for Piano» di Ed Baker; diteggiature del libro",
  collection: "riffs",
  mode: "major",
  videoKey: "C",
  baseKey: "C",
  swing: true,
  progression: ["C", "F", "C", "G", "F", "C", "G"],
  fullTips: ["Dal libro: Le note «rollate», soprattutto terze, seste, ottave e none, sono un modo comune di ornare un lick. Qui faccio il tremolo sulle terze e mi muovo per terze parallele andando verso gli accordi e tornando indietro. Questa tecnica imita il tremolo di uno strumento a corde.", "Le semibrevi con le barrette sono terze «rollate»: alterna velocemente le due note (dita 2 e 4) per tutta la battuta, come il tremolo di un mandolino.", "Nelle battute pari le terze parallele camminano verso l'accordo e tornano indietro (Mi/Sol, Do/Mi, Re/Fa, Mi♭/Sol♭, Mi/Sol…). La sinistra suona un boogie con la terza bemolle che sale alla terza.", "Nel libro la terza in tremolo è legata alla prima croma della battuta dopo; qui quella croma viene ribattuta."],
  parts: [
    {
      id: 1,
      title: "Battute 1–4",
      subtitle: "Do",
      focus: "Battute 1–4",
      tempo: 76,
      firstMeasure: 1,
      tips: ["Battuta 4: le terze salgono fino a La/Do per arrivare al Fa."],
      measures: [
        { chords: ["C"], rh: "E4+G4*:16", rf: "2/4", lh: "C2+G2:2 C2+G2:2 Eb2:2 E2:2 C2+G2:2 C2+G2:2 Eb2:2 E2:2" },
        { chords: ["C"], rh: "E4+G4:2 C4+E4:2 D4+F4:2 Eb4+Gb4:2 E4+G4:2 Eb4+Gb4:2 D4+F4:2 C4+E4:2", rf: "2/4 1/3 2/4 2/4 2/4 2/4 2/4 1/3", lh: "C2+G2:2 C2+G2:2 Eb2:2 E2:2 C2+G2:2 C2+G2:2 Eb2:2 E2:2" },
        { chords: ["C"], rh: "E4+G4*:16", rf: "2/4", lh: "C2+G2:2 C2+G2:2 Eb2:2 E2:2 C2+G2:2 C2+G2:2 Eb2:2 E2:2" },
        { chords: ["C"], rh: "E4+G4:2 C4+E4:2 D4+F4:2 Eb4+Gb4:2 E4+G4:2 F4+A4:2 G4+Bb4:2 A4+C5:2", rf: "2/4 1/3 2/4 2/4 2/4 2/4 2/4 2/4", lh: "C2+G2:2 C2+G2:2 Eb2:2 E2:2 C2+G2:2 C2+G2:2 Eb2:2 E2:2" },
      ],
    },
    {
      id: 2,
      title: "Battute 5–8",
      subtitle: "Fa → Do",
      focus: "Battute 5–8",
      tempo: 76,
      firstMeasure: 5,
      tips: ["Sul Fa le terze ruotano intorno a La/Do, con La♭ come nota blue."],
      measures: [
        { chords: ["F"], rh: "A4+C5*:16", rf: "2/4", lh: "F2+C3:2 F2+C3:2 Ab2:2 A2:2 F2+C3:2 F2+C3:2 Ab2:2 A2:2" },
        { chords: ["F"], rh: "A4+C5:2 F4+A4:2 G4+Bb4:2 Ab4+C5:2 A4+C5:2 Ab4+C5:2 G4+Bb4:2 F4+A4:2", rf: "2/4 1/3 2/4 2/4 3/5 2/4 2/4 1/3", lh: "F2+C3:2 F2+C3:2 Ab2:2 A2:2 F2+C3:2 F2+C3:2 Ab2:2 A2:2" },
        { chords: ["C"], rh: "E4+G4*:16", rf: "2/4", lh: "C2+G2:2 C2+G2:2 Eb2:2 E2:2 C2+G2:2 C2+G2:2 Eb2:2 E2:2" },
        { chords: ["C"], rh: "E4+G4:2 C4+E4:2 D4+F4:2 Eb4+Gb4:2 E4+G4:2 F4+A4:2 G4+Bb4:2 A4+C5:2", rf: "2/4 1/3 2/4 2/4 2/4 2/4 2/4 2/4", lh: "C2+G2:2 C2+G2:2 Eb2:2 E2:2 C2+G2:2 C2+G2:2 Eb2:2 E2:2" },
      ],
    },
    {
      id: 3,
      title: "Battute 9–12",
      subtitle: "Sol → Fa → Do → Sol",
      focus: "Battute 9–12",
      tempo: 76,
      firstMeasure: 9,
      tips: ["Ultima battuta: le terze salgono a semiminime verso il Do che ricomincia il giro."],
      measures: [
        { chords: ["G"], rh: "B4+D5:2 G4+B4:2 A4+C5:2 Bb4+Db5:2 B4+D5:2 Bb4+Db5:2 A4+C5:2 G4+B4:2", rf: "3/5 1/3 2/4 2/4 2/4 2/4 2/4 1/3", lh: "G2+D3:2 G2+D3:2 Bb2:2 B2:2 G2+D3:2 G2+D3:2 Bb2:2 B2:2" },
        { chords: ["F"], rh: "A4+C5:2 F4+A4:2 G4+Bb4:2 Ab4+C5:2 A4+C5:2 Ab4+C5:2 G4+Bb4:2 F4+A4:2", rf: "2/4 1/3 2/4 2/4 3/5 2/4 2/4 1/3", lh: "F2+C3:2 F2+C3:2 Ab2:2 A2:2 F2+C3:2 F2+C3:2 Ab2:2 A2:2" },
        { chords: ["C"], rh: "E4+G4:2 C4+E4:2 D4+F4:2 Eb4+Gb4:2 E4+G4:2 Eb4+Gb4:2 D4+F4:2 C4+E4:2", rf: "2/4 1/3 2/4 2/4 2/4 2/4 2/4 1/3", lh: "C2+G2:2 C2+G2:2 Eb2:2 E2:2 C2+G2:2 C2+G2:2 Eb2:2 E2:2" },
        { chords: ["G"], rh: "B3+D4:4 C4+E4:4 D4+F4:4 Eb4+Gb4:2 E4+G4:2", rf: "1/2 1/3 2/4 2/4 2/4", lh: "G2+D3:2 G2+D3:2 Bb2:2 B2:2 G2+D3:2 G2+D3:2 Bb2:2 B2:2" },
      ],
    },
  ],
};
