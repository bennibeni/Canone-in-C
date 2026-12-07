// «Michael, Row the Boat Ashore»: melodia di pubblico dominio sul giro Do – Sol – Lam – Fa di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const michaelRow = fourChordSong({
  slug: "4cs-michael-row",
  title: "Michael, Row the Boat Ashore",
  composer: "Spiritual tradizionale",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 90,
  style: "folk",
  bars: [["C"], ["C"], ["C"], ["C"], ["C"], ["F", "G"], ["C"], ["G", "C"]],
  melody: [
    { rh: "C4:4 E4:4 G4:6 E4:2", rf: "1 3 4 3" },
    { rh: "G4:4 A4:4 G4:8", rf: "4 5 4" },
    { rh: "r:4 E4:4 G4:4 A4:4", rf: "3 4 5" },
    { rh: "G4:16", rf: "4" },
    { rh: "E4:4 G4:4 G4:6 E4:2", rf: "3 5 5 3" },
    { rh: "F4:4 E4:4 D4:8", rf: "4 3 2" },
    { rh: "r:4 C4:4 D4:4 E4:4", rf: "1 2 3" },
    { rh: "D4:8 C4:8", rf: "2 1" },
  ],
  tips: [
    "Spiritual tradizionale (pubblico dominio).",
    "«Hallelujah» entra dopo una pausa di un tempo: conta la pausa prima di attaccare.",
  ],
});
