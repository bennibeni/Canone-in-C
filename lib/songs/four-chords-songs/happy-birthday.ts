// «Happy Birthday»: melodia di pubblico dominio sul giro Do – Sol – Lam – Fa di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const happyBirthday = fourChordSong({
  slug: "4cs-happy-birthday",
  title: "Happy Birthday",
  composer: "Mildred e Patty Hill",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 90,
  style: "folk",
  pickup: true,
  beats: 3,
  bars: [[], ["C"], ["G"], ["G"], ["C"], ["C"], ["F"], ["G"], ["C"]],
  melody: [
    { rh: "r:8 G3:3 G3:1", rf: "1 1" },
    { rh: "A3:4 G3:4 C4:4", rf: "2 1 4" },
    { rh: "B3:8 G3:3 G3:1", rf: "3 1 1" },
    { rh: "A3:4 G3:4 D4:4", rf: "2 1 5" },
    { rh: "C4:8 G3:3 G3:1", rf: "4 1 1" },
    { rh: "G4:4 E4:4 C4:4", rf: "5 3 1" },
    { rh: "B3:4 A3:4 F4:3 F4:1", rf: "2 1 5 5" },
    { rh: "E4:4 C4:4 D4:4", rf: "3 1 2" },
    { rh: "C4:12", rf: "1" },
  ],
  tips: [
    "Melodia delle sorelle Hill, di pubblico dominio (nell'UE dal 2017, negli USA dal 2016).",
    "In 3/4 con levare: le due note d'attacco sono una croma puntata e una semicroma.",
    "Battuta 5: salto d'ottava Sol3 → Sol4: sposta la mano durante la nota lunga.",
  ],
});
