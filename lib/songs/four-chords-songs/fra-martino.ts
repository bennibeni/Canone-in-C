// «Fra Martino»: melodia di pubblico dominio sul giro Do – Sol – Lam – Fa di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const fraMartino = fourChordSong({
  slug: "4cs-fra-martino",
  title: "Fra Martino",
  composer: "Tradizionale («Frère Jacques»)",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 100,
  style: "folk",
  bars: [["C"], ["C"], ["C", "G"], ["C", "G"], ["C"], ["C"], ["C"], ["C"]],
  melody: [
    { rh: "C4:4 D4:4 E4:4 C4:4", rf: "1 2 3 1" },
    { rh: "C4:4 D4:4 E4:4 C4:4", rf: "1 2 3 1" },
    { rh: "E4:4 F4:4 G4:8", rf: "3 4 5" },
    { rh: "E4:4 F4:4 G4:8", rf: "3 4 5" },
    { rh: "G4:2 A4:2 G4:2 F4:2 E4:4 C4:4", rf: "4 5 4 3 2 1" },
    { rh: "G4:2 A4:2 G4:2 F4:2 E4:4 C4:4", rf: "4 5 4 3 2 1" },
    { rh: "C4:4 G3:4 C4:8", rf: "4 1 4" },
    { rh: "C4:4 G3:4 C4:8", rf: "4 1 4" },
  ],
  tips: [
    "Canone tradizionale (pubblico dominio): ogni frase si ripete due volte.",
    "Si può suonare a canone: una seconda voce parte quando la prima arriva alla battuta 3.",
  ],
});
