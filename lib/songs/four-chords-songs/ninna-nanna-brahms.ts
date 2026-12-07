// «Ninna nanna (Wiegenlied)»: melodia di pubblico dominio sul giro Do – Sol – Lam – Fa di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const ninnaNannaBrahms = fourChordSong({
  slug: "4cs-ninna-nanna-brahms",
  title: "Ninna nanna (Wiegenlied)",
  composer: "Johannes Brahms (1868)",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 70,
  style: "classico",
  pickup: true,
  beats: 3,
  bars: [[], ["C"], ["C"], ["G"], ["G"], ["G"], ["G"], ["G"], ["C"]],
  melody: [
    { rh: "r:8 E4:2 E4:2", rf: "1 1" },
    { rh: "G4:8 E4:2 E4:2", rf: "3 1 1" },
    { rh: "G4:8 E4:2 G4:2", rf: "3 1 3" },
    { rh: "C5:4 B4:6 A4:2", rf: "4 3 2" },
    { rh: "A4:4 G4:4 D4:2 E4:2", rf: "2 1 1 2" },
    { rh: "F4:4 D4:4 D4:2 E4:2", rf: "3 1 1 2" },
    { rh: "F4:8 D4:2 F4:2", rf: "3 1 3" },
    { rh: "B4:2 A4:2 G4:4 B4:4", rf: "3 2 1 3" },
    { rh: "C5:12", rf: "4" },
  ],
  tips: [
    "Il «Wiegenlied» op. 49 n. 4 di Brahms (pubblico dominio), in 3/4 con levare di due crome.",
    "Suona morbido e legato: è una ninna nanna.",
  ],
});
