// «Oh My Darling, Clementine»: melodia di pubblico dominio sul giro Do – Sol – Lam – Fa di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const clementine = fourChordSong({
  slug: "4cs-clementine",
  title: "Oh My Darling, Clementine",
  composer: "Tradizionale americano (1884)",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 100,
  style: "folk",
  pickup: true,
  beats: 3,
  bars: [[], ["C"], ["C"], ["C"], ["G"], ["G"], ["C"], ["G"], ["C"]],
  melody: [
    { rh: "r:8 C4:2 C4:2", rf: "4 4" },
    { rh: "C4:6 G3:2 E4:2 E4:2", rf: "4 1 3 3" },
    { rh: "E4:6 C4:2 C4:2 E4:2", rf: "3 1 1 3" },
    { rh: "G4:6 G4:2 F4:2 E4:2", rf: "5 5 4 3" },
    { rh: "D4:8 D4:2 E4:2", rf: "2 2 3" },
    { rh: "F4:6 F4:2 E4:2 D4:2", rf: "4 4 3 2" },
    { rh: "E4:6 C4:2 C4:2 E4:2", rf: "3 1 1 3" },
    { rh: "D4:6 G3:2 B3:2 D4:2", rf: "2 1 3 5" },
    { rh: "C4:12", rf: "4" },
  ],
  tips: [
    "Ballata americana dell'Ottocento (pubblico dominio), in 3/4 con un levare di due crome.",
    "Bastano due accordi: Do e Sol.",
  ],
});
