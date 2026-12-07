// «Yankee Doodle»: melodia di pubblico dominio sul giro Do – Sol – Lam – Fa di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const yankeeDoodle = fourChordSong({
  slug: "4cs-yankee-doodle",
  title: "Yankee Doodle",
  composer: "Tradizionale americano",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 110,
  style: "folk",
  bars: [["C"], ["C", "G"], ["C"], ["C", "G"], ["C"], ["F", "C"], ["G"], ["C"]],
  melody: [
    { rh: "C4:4 C4:4 D4:4 E4:4", rf: "1 1 2 3" },
    { rh: "C4:4 E4:4 D4:4 G3:4", rf: "1 3 2 1" },
    { rh: "C4:4 C4:4 D4:4 E4:4", rf: "1 1 2 3" },
    { rh: "C4:8 B3:8", rf: "2 1" },
    { rh: "C4:4 C4:4 D4:4 E4:4", rf: "1 1 2 3" },
    { rh: "F4:4 E4:4 D4:4 C4:4", rf: "4 3 2 1" },
    { rh: "B3:4 G3:4 A3:4 B3:4", rf: "3 1 2 3" },
    { rh: "C4:8 C4:8", rf: "4 4" },
  ],
  tips: [
    "Canzone tradizionale americana del Settecento (pubblico dominio).",
    "Tutte semiminime: allegro e ben scandito.",
  ],
});
