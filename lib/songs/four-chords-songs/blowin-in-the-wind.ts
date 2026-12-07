// «Blowin' in the Wind» (Bob Dylan) sul giro Sol – Do – Re – Mim di «4 Chords».
// La melodia è presa dalla versione «Dagli spartiti» (lib/songs/blowin-in-the-wind.ts), battuta per battuta.
import { fourChordSong } from "./build";
import { blowinInTheWind as fromScore } from "../blowin-in-the-wind";

const G = ["G"], C = ["C"], D = ["D"];
const bars = [G, C, G, G, G, C, D, D, G, C, G, G, G, C, D, D, G, C, G, G, G, C, D, D, C, D, G, ["Em"], C, D, G, G];

const source = fromScore.parts.flatMap((p) => p.measures);
source.forEach((m, i) => {
  if (m.chords.join(" ") !== (bars[i] ?? []).join(" "))
    throw new Error(`«4 Chords Songs» – Blowin' in the Wind: alla battuta ${i + 1} «Dagli spartiti» ha ${m.chords.join(" – ")}, qui ${(bars[i] ?? []).join(" – ")}`);
});

// diteggiatura della destra, una stringa per battuta (le pause non contano)
const RF = [
  "4 4 4",
  "5 5 4",
  "4 2 1",
  "1 3",
  "5 5",
  "5 4 3",
  "4",
  "4 2 3",
  "4 4 4",
  "5 5 4",
  "4 2 1",
  "1 3",
  "5 3",
  "4 3 3",
  "2",
  "2 5 5",
  "5 5 5",
  "5 5 4",
  "4 4 2 1",
  "1 3",
  "5 5 5",
  "5 4 3",
  "4",
  "4 2",
  "3 3 2",
  "1 1",
  "2 2 2 1",
  "1 3",
  "4 4 3",
  "3 3 2 1",
  "2",
  "2",
];

export const blowinInTheWind = fourChordSong({
  slug: "4cs-blowin-in-the-wind",
  title: "Blowin' in the Wind",
  composer: "Bob Dylan",
  credit: "Melodia e accordi dalla versione «Dagli spartiti»; accompagnamenti della sinistra e diteggiature proposti",
  giro: ["G", "C", "D", "Em"],
  key: "G",
  tempo: 90,
  style: "folk",
  bars,
  melody: source.map((m, i) => ({ rh: m.rh, rf: RF[i] ?? "" })),
  tips: [
    "Tonalità di Sol maggiore: un accordo per battuta, quasi sempre Sol, Do e Re; il Mim compare solo nel ritornello (battuta 28).",
    "Battute 1–24: le tre domande della strofa; battute 25–32: il ritornello. Il ritornello finisce con un segno di ripetizione: si torna all'inizio per la seconda strofa.",
    "La melodia è la stessa della versione «Dagli spartiti»: se la correggi lì, cambia anche qui.",
  ],
});
