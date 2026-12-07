// «Oh! Susanna»: melodia di pubblico dominio sul giro C – G – F – Am di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const ohSusanna = fourChordSong({
  slug: "4cs-oh-susanna",
  title: "Oh! Susanna",
  composer: "Stephen Foster (1848)",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "F", "Am"],
  tempo: 90,
  style: "folk",
  pickup: true,
  bars: [[], ["C"], ["C", "G"], ["C"], ["G", "C"], ["F"], ["C", "G"], ["C"], ["G", "C"]],
  melody: [
    { rh: "r:12 C4:2 D4:2", rf: "1 2" },
    { rh: "E4:2 G4:2 G4:3 A4:1 G4:2 E4:2 C4:3 D4:1", rf: "3 4 4 5 4 3 1 2" },
    { rh: "E4:2 E4:2 D4:2 C4:2 D4:4 C4:2 D4:2", rf: "3 3 2 1 2 1 2" },
    { rh: "E4:2 G4:2 G4:3 A4:1 G4:2 E4:2 C4:3 D4:1", rf: "3 4 4 5 4 3 1 2" },
    { rh: "E4:2 E4:2 D4:2 D4:2 C4:8", rf: "3 3 2 2 1" },
    { rh: "F4:8 A4:8", rf: "3 5" },
    { rh: "A4:3 G4:1 G4:2 E4:2 C4:4 D4:4", rf: "5 4 4 3 1 2" },
    { rh: "E4:2 G4:2 G4:3 A4:1 G4:2 E4:2 C4:3 D4:1", rf: "3 4 4 5 4 3 1 2" },
    { rh: "E4:2 E4:2 D4:2 D4:2 C4:8", rf: "3 3 2 2 1" },
  ],
  tips: [
    "Canzone di Stephen Foster del 1848 (pubblico dominio), in una versione semplificata: strofa e ritornello.",
    "Levare di due crome (Do – Re); il ritmo croma puntata + semicroma va suonato «saltellato».",
    "Usa solo Do, Fa e Sol del giro.",
  ],
});
