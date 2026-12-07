// «Auld Lang Syne»: melodia di pubblico dominio sul giro Do – Sol – Lam – Fa di «4 Chords». Dita proposte.
import { fourChordSong } from "./build";

export const auldLangSyne = fourChordSong({
  slug: "4cs-auld-lang-syne",
  title: "Auld Lang Syne",
  composer: "Tradizionale scozzese (testo di Robert Burns, 1788)",
  credit: "Melodia di pubblico dominio; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  tempo: 80,
  style: "ballata",
  pickup: true,
  bars: [[], ["C"], ["G"], ["C"], ["F"], ["C"], ["G"], ["Am", "G"], ["C"]],
  melody: [
    { rh: "r:12 G3:4", rf: "1" },
    { rh: "C4:6 C4:2 C4:4 E4:4", rf: "1 1 1 3" },
    { rh: "D4:6 C4:2 D4:4 E4:4", rf: "2 1 2 3" },
    { rh: "C4:6 C4:2 E4:4 G4:4", rf: "1 1 3 5" },
    { rh: "A4:12 A4:4", rf: "5 5" },
    { rh: "G4:6 E4:2 E4:4 C4:4", rf: "4 2 2 1" },
    { rh: "D4:6 C4:2 D4:4 E4:4", rf: "2 1 2 3" },
    { rh: "C4:6 A3:2 A3:4 G3:4", rf: "3 2 2 1" },
    { rh: "C4:12 r:4", rf: "4" },
  ],
  tips: [
    "Canto tradizionale scozzese (pubblico dominio), noto in Italia come «Valzer delle candele».",
    "Il ritmo croma puntata + semicroma torna in quasi ogni battuta: la puntata è lunga, la semicroma breve.",
  ],
});
