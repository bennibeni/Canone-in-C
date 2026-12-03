// «Stand by me»: giro di basso I – vi – IV – V in Sol e la melodia di 8 battute dall'immagine fornita da Ben.
// Il basso e le diteggiature sono proposte.
import type { Song } from "../../score";

export const standByMe: Song = {
  slug: "stand-by-me",
  title: "Stand by me",
  composer: "Esercizio",
  credit: "Melodia dall'esempio fornito; il giro di basso e le diteggiature sono proposte",
  collection: "esercizi",
  mode: "major",
  videoKey: "G",
  baseKey: "G",
  progression: ["G", "Em", "C", "D"],
  fullTips: [
    "«Stand by Me» (Ben E. King, 1961) è costruita sul giro I – vi – IV – V: in Sol sono Sol, Mi minore, Do e Re.",
    "Prima impara il giro di basso da solo (parte 1), poi le due frasi della melodia con il basso sotto (parti 2 e 3).",
    "La melodia è piena di sincopi (note legate a cavallo del movimento) e ha due «blue notes»: il Si♭ e il La♯ in acciaccatura.",
    "Il giro di basso non è nell'esempio: è una proposta ispirata al celebre riff del brano.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · Il giro di basso",
      subtitle: "Sol – Mi minore – Do – Re, solo sinistra",
      focus: "Battute 1–4",
      tempo: 90,
      firstMeasure: 1,
      tips: ["Il giro Sol – Mi minore – Do – Re (I – vi – IV – V) è quello di «Stand by Me»; il brano si apre proprio con il basso.", "Su ogni accordo: fondamentale lunga, fondamentale breve, poi terza, quinta, sesta e di nuovo quinta (5-5-3-2-1-2). Sul Mi minore la sesta è sostituita dalla settima (Re).", "Tieni il ritmo «lunga – corta» delle prime due note: è il carattere del giro."],
      measures: [
        { chords: ["G"], rh: "r:16", rf: "", lh: "G2:6 G2:2 B2:2 D3:2 E3:2 D3:2", lf: "5 5 3 2 1 2" },
        { chords: ["Em"], rh: "r:16", rf: "", lh: "E2:6 E2:2 G2:2 B2:2 D3:2 B2:2", lf: "5 5 3 2 1 2" },
        { chords: ["C"], rh: "r:16", rf: "", lh: "C2:6 C2:2 E2:2 G2:2 A2:2 G2:2", lf: "5 5 3 2 1 2" },
        { chords: ["D"], rh: "r:16", rf: "", lh: "D2:6 D2:2 F#2:2 A2:2 B2:2 A2:2", lf: "5 5 3 2 1 2" },
      ],
    },
    {
      id: 2,
      title: "2 · Prima frase",
      subtitle: "Battute 1–4 della melodia, Sol e Mi minore",
      focus: "Battute 5–8",
      tempo: 80,
      firstMeasure: 5,
      tips: ["Le legature uniscono note uguali a cavallo del movimento: suona la prima e tieni premuto, è la sincope che dà swing alla melodia.", "Nelle battute 1–2 compaiono il Si♭ (nota blue) e l'acciaccatura La♯ → Si: sfiorala appena prima del Si.", "Battuta 2: il pollice passa sotto per il Si, poi il 3 scavalca il pollice per scendere La – Sol – Re."],
      measures: [
        { chords: ["G"], rh: "G5:6 G5_:2 G5:2 E5:2 D5:2 Bb4:2", rf: "5 5 5 3 2 1", lh: "G2:6 G2:2 B2:2 D3:2 E3:2 D3:2", lf: "5 5 3 2 1 2" },
        { chords: ["G"], rh: "B4:2 D5:2 E5:2 A#4~B4_:2 B4:2 A4:2 G4:2 D4:2", rf: "1 2 3 1 1 3 2 1", lh: "G2:6 G2:2 B2:2 D3:2 E3:2 D3:2", lf: "5 5 3 2 1 2" },
        { chords: ["Em"], rh: "E4:2 G4:4 G4_:2 G4:2 E4:2 G4:2 A4:2", rf: "1 3 3 3 1 3 4", lh: "E2:6 E2:2 G2:2 B2:2 D3:2 B2:2", lf: "5 5 3 2 1 2" },
        { chords: ["Em"], rh: "E4:6 B4_:2 B4:2 A4:2 G4:2 D4:2", rf: "1 5 5 4 3 1", lh: "E2:6 E2:2 G2:2 B2:2 D3:2 B2:2", lf: "5 5 3 2 1 2" },
      ],
    },
    {
      id: 3,
      title: "3 · Seconda frase",
      subtitle: "Battute 5–8 della melodia, Do – Re – Sol",
      focus: "Battute 9–12",
      tempo: 80,
      firstMeasure: 9,
      tips: ["Il Re alla fine della battuta 5 è legato al Re puntato della battuta 6: non ribatterlo.", "Battuta 7: dopo il pollice sul Re, il 3 scavalca per Si e La e il pollice chiude sul Sol grave.", "Mani insieme: la sinistra ripete lo stesso disegno della parte 1 su ogni accordo; la melodia entra spesso in controtempo rispetto al basso."],
      measures: [
        { chords: ["C"], rh: "E4:2 G4:2 A4_:4 A4:2 G4:2 E4:2 D4_:2", rf: "2 3 4 4 3 2 1", lh: "C2:6 C2:2 E2:2 G2:2 A2:2 G2:2", lf: "5 5 3 2 1 2" },
        { chords: ["D"], rh: "D4:6 A4:2 A#4~B4:2 A4:2 G4:2 E4:2", rf: "1 3 4 3 2 1", lh: "D2:6 D2:2 F#2:2 A2:2 B2:2 A2:2", lf: "5 5 3 2 1 2" },
        { chords: ["G"], rh: "G4:4 E4:2 D4:2 E4:2 D4:2 B3:2 A3:2", rf: "3 2 1 2 1 3 2", lh: "G2:6 G2:2 B2:2 D3:2 E3:2 D3:2", lf: "5 5 3 2 1 2" },
        { chords: ["G"], rh: "G3:12 r:4", rf: "1", lh: "G2+D3:12 r:4", lf: "5/1" },
      ],
    },
  ],
};
