// «Amazing Grace»: melodia di pubblico dominio sul giro C – F – Am – G di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const amazingGrace = fourChordSong({
  slug: "4cs-amazing-grace",
  title: "Amazing Grace",
  composer: "Tradizionale (testo di John Newton, 1779)",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "F", "Am", "G"],
  tempo: 80,
  style: "ballata",
  pickup: true,
  beats: 3,
  bars: [[], ["C"], ["C"], ["F"], ["C"], ["C"], ["C"], ["G"], ["G"], ["C"], ["C"], ["F"], ["C"], ["C"], ["G"], ["C"]],
  melody: [
    { rh: "r:8 G3:4", rf: "1" },
    { rh: "C4:8 E4:2 C4:2", rf: "3 5 3" },
    { rh: "E4:8 D4:4", rf: "5 4" },
    { rh: "C4:8 A3:4", rf: "3 2" },
    { rh: "G3:8 G3:4", rf: "1 1" },
    { rh: "C4:8 E4:2 C4:2", rf: "3 5 3" },
    { rh: "E4:8 D4:4", rf: "5 4" },
    { rh: "G4:12", rf: "5" },
    { rh: "G4:8 E4:4", rf: "5 3" },
    { rh: "G4:8 E4:2 C4:2", rf: "5 3 1" },
    { rh: "E4:8 D4:4", rf: "5 4" },
    { rh: "C4:8 A3:4", rf: "3 2" },
    { rh: "G3:8 G3:4", rf: "1 1" },
    { rh: "C4:8 E4:2 C4:2", rf: "3 5 3" },
    { rh: "E4:8 D4:4", rf: "5 4" },
    { rh: "C4:12", rf: "3" },
  ],
  tips: [
    "Melodia tradizionale «New Britain» (pubblico dominio), in 3/4: tre tempi per battuta.",
    "Levare di una semiminima (Sol). In 3/4 la sinistra ha un solo accordo per battuta.",
    "Usa solo Do, Fa e Sol del giro.",
  ],
});
