// «Inno alla gioia»: melodia di pubblico dominio sul giro C – G – Am – F di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const innoAllaGioia = fourChordSong({
  slug: "4cs-inno-alla-gioia",
  title: "Inno alla gioia",
  composer: "Ludwig van Beethoven (1824)",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 100,
  style: "classico",
  bars: [["C"], ["G"], ["C"], ["G"], ["C"], ["G"], ["C"], ["G", "C"], ["G", "C"], ["G", "C"], ["G"], ["C", "G"], ["C"], ["G"], ["C"], ["G", "C"]],
  melody: [
    { rh: "E4:4 E4:4 F4:4 G4:4", rf: "3 3 4 5" },
    { rh: "G4:4 F4:4 E4:4 D4:4", rf: "5 4 3 2" },
    { rh: "C4:4 C4:4 D4:4 E4:4", rf: "1 1 2 3" },
    { rh: "E4:6 D4:2 D4:8", rf: "3 2 2" },
    { rh: "E4:4 E4:4 F4:4 G4:4", rf: "3 3 4 5" },
    { rh: "G4:4 F4:4 E4:4 D4:4", rf: "5 4 3 2" },
    { rh: "C4:4 C4:4 D4:4 E4:4", rf: "1 1 2 3" },
    { rh: "D4:6 C4:2 C4:8", rf: "2 1 1" },
    { rh: "D4:4 D4:4 E4:4 C4:4", rf: "2 2 3 1" },
    { rh: "D4:4 E4:2 F4:2 E4:4 C4:4", rf: "2 3 4 3 1" },
    { rh: "D4:4 E4:2 F4:2 E4:4 D4:4", rf: "2 3 4 3 2" },
    { rh: "C4:4 D4:4 G3:8", rf: "1 2 1" },
    { rh: "E4:4 E4:4 F4:4 G4:4", rf: "3 3 4 5" },
    { rh: "G4:4 F4:4 E4:4 D4:4", rf: "5 4 3 2" },
    { rh: "C4:4 C4:4 D4:4 E4:4", rf: "1 1 2 3" },
    { rh: "D4:6 C4:2 C4:8", rf: "2 1 1" },
  ],
  tips: [
    "Il tema dell'ultimo movimento della Nona Sinfonia (pubblico dominio).",
    "Nella parte centrale (battute 9–12) la mano si sposta: Sol3 alla battuta 12 con il pollice.",
    "Usa solo Do e Sol del giro.",
  ],
});
