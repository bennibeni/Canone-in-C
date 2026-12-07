// «4 Chords»: giri di quattro accordi (dalla lista fornita da Ben, senza i doppioni),
// ognuno con i modi di suonarlo in ordine di difficoltà (vedi styles.ts). Le melodie arriveranno dopo.
import type { Song } from "../../score";
import { fourChordParts, inversionName, STYLES, type FourChord } from "./styles";

const IT: Record<string, string> = { C: "Do", D: "Re", E: "Mi", F: "Fa", G: "Sol", A: "La", B: "Si" };
const itName = (n: string) => IT[n[0]] + n.slice(1).replace("#", "♯").replace(/^b/, "♭");

function g(slug: string, title: string, chords: FourChord[]): Song {
  return {
    slug,
    title,
    composer: "4 Chords",
    credit: "Giro di accordi dalla lista fornita; modi di suonarlo e diteggiature proposti",
    collection: "fourchords",
    mode: "major",
    videoKey: "C",
    baseKey: "C",
    progression: chords.map((c) => c.name),
    fullTips: [
      `${STYLES.length} modi di suonare lo stesso giro, dal più semplice al più difficile: passa al successivo quando il precedente è sicuro a tempo.`,
      "Rivolti della destra: " + chords.map((c) => `${itName(c.name)} = ${c.rh.map(itName).join("–")} (${inversionName(c)})`).join("; ") + ".",
      "I rivolti sono scelti perché la destra si sposti il meno possibile: le note in comune fra due accordi restano sotto lo stesso dito.",
    ],
    parts: fourChordParts(chords),
  };
}

/** Sezione «4 Chords»: i giri nell'ordine della lista */
export const FOUR_CHORDS: Song[] = [
  g("4c-c-g-am-f", "Do – Sol – Lam – Fa", [{ name: "C", rh: ["E", "G", "C"] }, { name: "G", rh: ["D", "G", "B"] }, { name: "Am", rh: ["E", "A", "C"] }, { name: "F", rh: ["F", "A", "C"] }]),
  g("4c-g-c-d-em", "Sol – Do – Re – Mim", [{ name: "G", rh: ["G", "B", "D"] }, { name: "C", rh: ["G", "C", "E"] }, { name: "D", rh: ["F#", "A", "D"] }, { name: "Em", rh: ["G", "B", "E"] }]),
  g("4c-am-f-g-c", "Lam – Fa – Sol – Do", [{ name: "Am", rh: ["E", "A", "C"] }, { name: "F", rh: ["F", "A", "C"] }, { name: "G", rh: ["D", "G", "B"] }, { name: "C", rh: ["E", "G", "C"] }]),
  g("4c-dm-c-f-g", "Rem – Do – Fa – Sol", [{ name: "Dm", rh: ["D", "F", "A"] }, { name: "C", rh: ["E", "G", "C"] }, { name: "F", rh: ["F", "A", "C"] }, { name: "G", rh: ["D", "G", "B"] }]),
  g("4c-f-bb-c-dm", "Fa – Si♭ – Do – Rem", [{ name: "F", rh: ["F", "A", "C"] }, { name: "Bb", rh: ["F", "Bb", "D"] }, { name: "C", rh: ["E", "G", "C"] }, { name: "Dm", rh: ["F", "A", "D"] }]),
  g("4c-dm-gm-bb-am", "Rem – Solm – Si♭ – Lam", [{ name: "Dm", rh: ["D", "F", "A"] }, { name: "Gm", rh: ["D", "G", "Bb"] }, { name: "Bb", rh: ["D", "F", "Bb"] }, { name: "Am", rh: ["E", "A", "C"] }]),
  g("4c-dm-a-g-bm", "Rem – La – Sol – Sim", [{ name: "Dm", rh: ["D", "F", "A"] }, { name: "A", rh: ["C#", "E", "A"] }, { name: "G", rh: ["B", "D", "G"] }, { name: "Bm", rh: ["B", "D", "F#"] }]),
  g("4c-am-f-c-g", "Lam – Fa – Do – Sol", [{ name: "Am", rh: ["E", "A", "C"] }, { name: "F", rh: ["F", "A", "C"] }, { name: "C", rh: ["E", "G", "C"] }, { name: "G", rh: ["D", "G", "B"] }]),
  g("4c-c-g-am-d", "Do – Sol – Lam – Re", [{ name: "C", rh: ["E", "G", "C"] }, { name: "G", rh: ["D", "G", "B"] }, { name: "Am", rh: ["E", "A", "C"] }, { name: "D", rh: ["D", "F#", "A"] }]),
  g("4c-c-f-am-g", "Do – Fa – Lam – Sol", [{ name: "C", rh: ["E", "G", "C"] }, { name: "F", rh: ["F", "A", "C"] }, { name: "Am", rh: ["E", "A", "C"] }, { name: "G", rh: ["D", "G", "B"] }]),
  g("4c-dm-f-am-g", "Rem – Fa – Lam – Sol", [{ name: "Dm", rh: ["D", "F", "A"] }, { name: "F", rh: ["F", "A", "C"] }, { name: "Am", rh: ["E", "A", "C"] }, { name: "G", rh: ["D", "G", "B"] }]),
  g("4c-g-d-c-em", "Sol – Re – Do – Mim", [{ name: "G", rh: ["D", "G", "B"] }, { name: "D", rh: ["D", "F#", "A"] }, { name: "C", rh: ["E", "G", "C"] }, { name: "Em", rh: ["E", "G", "B"] }]),
  g("4c-em-c-g-d", "Mim – Do – Sol – Re", [{ name: "Em", rh: ["E", "G", "B"] }, { name: "C", rh: ["E", "G", "C"] }, { name: "G", rh: ["D", "G", "B"] }, { name: "D", rh: ["D", "F#", "A"] }]),
  g("4c-g-d-em-c", "Sol – Re – Mim – Do", [{ name: "G", rh: ["D", "G", "B"] }, { name: "D", rh: ["D", "F#", "A"] }, { name: "Em", rh: ["E", "G", "B"] }, { name: "C", rh: ["E", "G", "C"] }]),
  g("4c-c-g-f-am", "Do – Sol – Fa – Lam", [{ name: "C", rh: ["C", "E", "G"] }, { name: "G", rh: ["D", "G", "B"] }, { name: "F", rh: ["C", "F", "A"] }, { name: "Am", rh: ["E", "A", "C"] }]),
  g("4c-c-f-g-ab", "Do – Fa – Sol – La♭", [{ name: "C", rh: ["C", "E", "G"] }, { name: "F", rh: ["C", "F", "A"] }, { name: "G", rh: ["B", "D", "G"] }, { name: "Ab", rh: ["C", "Eb", "Ab"] }]),
  g("4c-g-c-em-d", "Sol – Do – Mim – Re", [{ name: "G", rh: ["D", "G", "B"] }, { name: "C", rh: ["E", "G", "C"] }, { name: "Em", rh: ["E", "G", "B"] }, { name: "D", rh: ["D", "F#", "A"] }]),
  g("4c-f-dm-bb-c", "Fa – Rem – Si♭ – Do", [{ name: "F", rh: ["C", "F", "A"] }, { name: "Dm", rh: ["D", "F", "A"] }, { name: "Bb", rh: ["D", "F", "Bb"] }, { name: "C", rh: ["C", "E", "G"] }]),
  g("4c-g-d-am-c", "Sol – Re – Lam – Do", [{ name: "G", rh: ["D", "G", "B"] }, { name: "D", rh: ["D", "F#", "A"] }, { name: "Am", rh: ["E", "A", "C"] }, { name: "C", rh: ["E", "G", "C"] }]),
  g("4c-f-c-am-g", "Fa – Do – Lam – Sol", [{ name: "F", rh: ["F", "A", "C"] }, { name: "C", rh: ["E", "G", "C"] }, { name: "Am", rh: ["E", "A", "C"] }, { name: "G", rh: ["D", "G", "B"] }]),
  g("4c-c-g-em-d", "Do – Sol – Mim – Re", [{ name: "C", rh: ["E", "G", "C"] }, { name: "G", rh: ["D", "G", "B"] }, { name: "Em", rh: ["E", "G", "B"] }, { name: "D", rh: ["D", "F#", "A"] }]),
  g("4c-am-e-f-c", "Lam – Mi – Fa – Do", [{ name: "Am", rh: ["E", "A", "C"] }, { name: "E", rh: ["E", "G#", "B"] }, { name: "F", rh: ["F", "A", "C"] }, { name: "C", rh: ["E", "G", "C"] }]),
  g("4c-g-am-c-d", "Sol – Lam – Do – Re", [{ name: "G", rh: ["D", "G", "B"] }, { name: "Am", rh: ["E", "A", "C"] }, { name: "C", rh: ["E", "G", "C"] }, { name: "D", rh: ["D", "F#", "A"] }]),
  g("4c-g-f-c-bb", "Sol – Fa – Do – Si♭", [{ name: "G", rh: ["D", "G", "B"] }, { name: "F", rh: ["F", "A", "C"] }, { name: "C", rh: ["E", "G", "C"] }, { name: "Bb", rh: ["D", "F", "Bb"] }]),
];
