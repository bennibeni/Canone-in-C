// «When the Saints Go Marching In»: melodia di pubblico dominio sul giro C – F – Am – G di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const whenTheSaints = fourChordSong({
  slug: "4cs-when-the-saints",
  title: "When the Saints Go Marching In",
  composer: "Tradizionale",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "F", "Am", "G"],
  tempo: 100,
  style: "jazz",
  pickup: true,
  // armonizzazione tradizionale: Sol7 come dominante, Do7 che porta al Fa (battute 10–12)
  bars: [[], ["C"], ["C"], ["C"], ["C"], ["C"], ["C"], ["G7"], ["G7"], ["C"], ["C7"], ["F"], ["F"], ["C"], ["G7"], ["C"]],
  melody: [
    { rh: "r:4 C4:4 E4:4 F4:4", rf: "1 3 4" },
    { rh: "G4:16", rf: "5" },
    { rh: "r:4 C4:4 E4:4 F4:4", rf: "1 3 4" },
    { rh: "G4:16", rf: "5" },
    { rh: "r:4 C4:4 E4:4 F4:4", rf: "1 3 4" },
    { rh: "G4:8 E4:8", rf: "5 3" },
    { rh: "C4:8 E4:8", rf: "1 3" },
    { rh: "D4:16", rf: "2" },
    { rh: "r:4 E4:4 E4:4 D4:4", rf: "3 3 2" },
    { rh: "C4:12 C4:4", rf: "1 1" },
    { rh: "E4:8 G4:4 G4:4", rf: "3 5 5" },
    { rh: "F4:16", rf: "4" },
    { rh: "r:4 E4:4 F4:4 G4:4", rf: "3 4 5" },
    { rh: "E4:8 C4:8", rf: "3 1" },
    { rh: "D4:16", rf: "2" },
    { rh: "C4:16", rf: "1" },
  ],
  tips: [
    "Spiritual tradizionale afroamericano (pubblico dominio).",
    "Il brano parte in levare: «Oh when the» sono tre semiminime prima della prima battuta.",
    "Armonizzazione tradizionale con tre accordi del giro: Do, Fa e Sol, con le settime Sol7 (la dominante) e Do7 alla battuta 10, che porta al Fa delle battute 11–12.",
  ],
});
