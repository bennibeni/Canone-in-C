// «No Woman No Cry» (Vincent Ford): gli accordi battuta per battuta sul giro Do – Sol – Lam – Fa.
// La melodia è presa dalla versione «Dagli spartiti» (lib/songs/no-woman-no-cry-spartito.ts), che ha solo
// le prime 12 battute: dalla 13 in poi la destra tace finché non viene completata lì.
import { fourChordSong } from "./build";
import { noWomanNoCrySpartito } from "../no-woman-no-cry-spartito";

const CG = ["C", "G"], AF = ["Am", "F"], CF = ["C", "F"];
const bars = [CG, AF, CF, CG, CG, AF, CF, CG, CG, AF, CG, AF, CG, AF, CG, AF, CG, AF, CG, AF, CG, AF, CG, AF, ["C"]];

const source = noWomanNoCrySpartito.parts.flatMap((p) => p.measures);
if (source.length > bars.length) throw new Error(`«4 Chords Songs» – No Woman No Cry: «Dagli spartiti» ha ${source.length} battute, qui ${bars.length}`);
source.forEach((m, i) => {
  if (m.chords.join(" ") !== bars[i].join(" "))
    throw new Error(`«4 Chords Songs» – No Woman No Cry: alla battuta ${i + 1} «Dagli spartiti» ha ${m.chords.join(" – ")}, qui ${bars[i].join(" – ")}`);
});

// diteggiatura della destra, una stringa per battuta (le pause non contano)
const RF = [
  "3 2 3 2 1",
  "",
  "4 5 4 5 2",
  "",
  "3 2 4 3",
  "1",
  "4 5 4 5 2",
  "",
  "3 3 5 5 3",
  "5 5 5 3 1",
  "5 5 5 5 4 5 2",
  "4 3",
];

export const noWomanNoCry4 = fourChordSong({
  slug: "4cs-no-woman-no-cry",
  title: "No Woman No Cry",
  composer: "Vincent Ford",
  credit: "Accordi dallo spartito fornito; melodia delle battute 1–12 dalla versione «Dagli spartiti»; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["C", "G", "Am", "F"],
  bars,
  melody: bars.map((_, i) => (source[i] ? { rh: source[i].rh, rf: RF[i] } : { rh: "r:16" })),
  tempo: 76,
  style: "reggae",
  tips: [
    "«Moderate Reggae»: quasi tutte le battute hanno due accordi, uno per metà battuta.",
    "D.C. al Coda: dopo la battuta 24 si torna all'inizio, si suona fino alla battuta 7 e si salta alla Coda (battuta 25, Do tenuto).",
    "Le battute 3 e 7 usano Do – Fa invece di Do – Sol.",
    "La melodia (battute 1–12) è quella della versione «Dagli spartiti»: se la completi lì, compare anche qui.",
  ],
});
