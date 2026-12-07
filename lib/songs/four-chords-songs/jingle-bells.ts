// «Jingle Bells»: melodia di pubblico dominio sul giro C – G – Am – F di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const jingleBells = fourChordSong({
  slug: "4cs-jingle-bells",
  title: "Jingle Bells",
  composer: "James Lord Pierpont (1857)",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 110,
  style: "folk",
  bars: [["C"], ["C"], ["C"], ["C"], ["F"], ["C"], ["G"], ["G"], ["C"], ["C"], ["C"], ["C"], ["F"], ["C"], ["G"], ["C"]],
  melody: [
    { rh: "E4:4 E4:4 E4:8", rf: "3 3 3" },
    { rh: "E4:4 E4:4 E4:8", rf: "3 3 3" },
    { rh: "E4:4 G4:4 C4:6 D4:2", rf: "3 5 1 2" },
    { rh: "E4:16", rf: "3" },
    { rh: "F4:4 F4:4 F4:6 F4:2", rf: "4 4 4 4" },
    { rh: "F4:4 E4:4 E4:4 E4:2 E4:2", rf: "4 3 3 3 3" },
    { rh: "E4:4 D4:4 D4:4 E4:4", rf: "3 2 2 3" },
    { rh: "D4:8 G4:8", rf: "2 5" },
    { rh: "E4:4 E4:4 E4:8", rf: "3 3 3" },
    { rh: "E4:4 E4:4 E4:8", rf: "3 3 3" },
    { rh: "E4:4 G4:4 C4:6 D4:2", rf: "3 5 1 2" },
    { rh: "E4:16", rf: "3" },
    { rh: "F4:4 F4:4 F4:6 F4:2", rf: "4 4 4 4" },
    { rh: "F4:4 E4:4 E4:4 E4:2 E4:2", rf: "4 3 3 3 3" },
    { rh: "G4:4 G4:4 F4:4 D4:4", rf: "5 5 4 2" },
    { rh: "C4:16", rf: "1" },
  ],
  tips: [
    "Il ritornello di «Jingle Bells» (Pierpont, 1857, pubblico dominio).",
    "Nell'originale la battuta 7 ha Re7: qui è semplificata con Sol, che resta nel giro.",
    "Le note ribattute (Mi – Mi – Mi) con lo stesso dito, rilasciando il tasto tra una e l'altra.",
  ],
});
