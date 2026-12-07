// «Come Together» (Lennon/McCartney) sul giro Rem – La – Sol – Sim di «4 Chords».
// Melodia e accordi presi dalla versione «Dagli spartiti» (lib/songs/come-together-spartito.ts), battuta per battuta.
import { fourChordSong } from "./build";
import { comeTogetherSpartito } from "../come-together-spartito";

const source = comeTogetherSpartito.parts.flatMap((p) => p.measures);

// diteggiatura della destra, una stringa per battuta (le pause non contano)
const RF = [
  "4 4 4 4 2 1 2",
  "4 4 4 2 1 2",
  "4 4 4 2 1 2",
  "4 2 4 2 1 2",
  "3 3",
  "3 2 3",
  "4 4 4 4 4 4 4 4",
  "4 4 4 4",
  "1 2 5 3",
  "1 2 5 3",
  "4 4 4 4 2 1 2",
  "4 2 4 2 1 2",
  "4 2 4 2 1 2",
  "4 2 4 2 1 2",
  "3 3 2 3",
  "3 3 2 3",
  "4 4 4 4 4 4 4 4",
  "4 4 4 4 2 2",
  "5 3 3",
  "4 3 1 3",
  "3 1 2 5 3",
  "1 2 5 3",
  "5 5 4 3",
  "3",
];

export const comeTogether4 = fourChordSong({
  slug: "4cs-come-together",
  title: "Come Together",
  composer: "John Lennon / Paul McCartney",
  credit: "Melodia e accordi dalla versione «Dagli spartiti»; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["Dm", "A", "G", "Bm"],
  key: "F",
  mode: "minor",
  tempo: 84,
  style: "rock",
  bars: source.map((m) => m.chords),
  melody: source.map((m, i) => ({ rh: m.rh, rf: RF[i] ?? "" })),
  tips: [
    "Re minore: la strofa resta a lungo su Rem, poi La e Sol; il Sim arriva solo nel ritornello (battuta 19).",
    "Accordi lunghi (quattro battute di Rem, due di La, due di Sol): gli accompagnamenti ritmici della sinistra (semiminime, ottave spezzate, levare) tengono vivo il groove.",
    "La melodia è quella della versione «Dagli spartiti»: se la correggi lì, cambia anche qui.",
  ],
});
