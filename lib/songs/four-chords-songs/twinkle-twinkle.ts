// «Twinkle Twinkle Little Star»: melodia di pubblico dominio sul giro Do – Sol – Lam – Fa di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const twinkleTwinkle = fourChordSong({
  slug: "4cs-twinkle-twinkle",
  title: "Twinkle Twinkle Little Star",
  composer: "Tradizionale francese («Ah ! vous dirai-je, maman»)",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 90,
  style: "classico",
  bars: [["C"], ["F", "C"], ["F", "C"], ["G", "C"], ["C", "F"], ["C", "G"], ["C", "F"], ["C", "G"], ["C"], ["F", "C"], ["F", "C"], ["G", "C"]],
  melody: [
    { rh: "C4:4 C4:4 G4:4 G4:4", rf: "1 1 4 4" },
    { rh: "A4:4 A4:4 G4:8", rf: "5 5 4" },
    { rh: "F4:4 F4:4 E4:4 E4:4", rf: "4 4 3 3" },
    { rh: "D4:4 D4:4 C4:8", rf: "2 2 1" },
    { rh: "G4:4 G4:4 F4:4 F4:4", rf: "5 5 4 4" },
    { rh: "E4:4 E4:4 D4:8", rf: "3 3 2" },
    { rh: "G4:4 G4:4 F4:4 F4:4", rf: "5 5 4 4" },
    { rh: "E4:4 E4:4 D4:8", rf: "3 3 2" },
    { rh: "C4:4 C4:4 G4:4 G4:4", rf: "1 1 4 4" },
    { rh: "A4:4 A4:4 G4:8", rf: "5 5 4" },
    { rh: "F4:4 F4:4 E4:4 E4:4", rf: "4 4 3 3" },
    { rh: "D4:4 D4:4 C4:8", rf: "2 2 1" },
  ],
  tips: [
    "Melodia francese del Settecento (pubblico dominio), la stessa delle Variazioni K. 265 di Mozart.",
    "Tutte semiminime e minime: il brano ideale per iniziare a suonare con due mani.",
  ],
});
