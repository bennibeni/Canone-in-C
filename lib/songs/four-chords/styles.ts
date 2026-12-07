// «4 Chords»: modi di suonare un giro di quattro accordi, in ordine di difficoltà.
// Ogni modo è una funzione che, dato il giro (nomi e rivolti della destra), costruisce le battute.
import type { Measure, Part } from "../../score";

/** un accordo del giro: nome (es. "Am") e note della destra dal basso verso l'alto (es. ["E", "A", "C"]) */
export interface FourChord {
  name: string;
  rh: string[];
}

const PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const pc = (n: string) => (PC[n[0]] + (n.includes("#") ? 1 : 0) - (n.slice(1).includes("b") ? 1 : 0) + 12) % 12;
/** nome con ottava → numero MIDI */
const midiOf = (n: string, oct: number) => 12 * (oct + 1) + PC[n[0]] + (n.includes("#") ? 1 : 0) - (n.slice(1).includes("b") ? 1 : 0);
export const rootOf = (chord: string) => /^[A-G](#|b)?/.exec(chord)![0];
export const minor = (chord: string) => /^[A-G](#|b)?m(?!aj)/.test(chord);

/** nota scritta con l'ottava, scelta in modo che il MIDI stia tra lo e lo+11 */
export function place(name: string, lo: number) {
  for (let oct = 0; oct < 9; oct++) {
    const m = midiOf(name, oct);
    if (m >= lo && m < lo + 12) return { s: `${name}${oct}`, m };
  }
  throw new Error(name);
}

/** nome della nota a `semis` semitoni sopra la fondamentale, con l'ortografia dell'accordo */
const LETTERS = "CDEFGAB";
export function above(root: string, semis: number, steps: number) {
  const letter = LETTERS[(LETTERS.indexOf(root[0]) + steps) % 7];
  const target = (pc(root) + semis) % 12;
  const d = (target - PC[letter] + 12) % 12;
  return letter + (d === 0 ? "" : d === 1 ? "#" : d === 11 ? "b" : d === 2 ? "##" : "bb");
}

/** le voci pronte per un accordo: destra (rivolto dell'immagine), basso, quinta e ottava della sinistra */
function voices(c: FourChord) {
  const out: { s: string; m: number }[] = [];
  let lo = c.rh[0][0] === "B" ? 59 : 60; // dal Si3 / Do4 in su
  for (const n of c.rh) {
    const p = place(n, lo);
    out.push(p);
    lo = p.m + 1;
  }
  const r = rootOf(c.name);
  // fondamentale grave: la più alta che lascia l'ottava sotto la nota più bassa della destra
  const bass = place(r, out[0].m - 24);
  const fifth = place(above(r, 7, 4), bass.m + 1);
  const oct = place(r, bass.m + 1);
  const third = minor(c.name) ? 3 : 4;
  return { rh: out.map((x) => x.s), rhM: out.map((x) => x.m), bass: bass.s, fifth: fifth.s, oct: oct.s, third };
}

const chordTok = (ns: string[], d: number, tie = false) => `${ns.map((n) => n + (tie ? "_" : "")).join("+")}:${d}`;

/** diteggiatura della destra per un accordo di tre note in posizione stretta */
function rhFing(m: number[]) {
  // primo rivolto (terza + quarta): 1/2/5; fondamentale e secondo rivolto: 1/3/5
  return m[1] - m[0] <= 4 && m[2] - m[1] === 5 ? [1, 2, 5] : [1, 3, 5];
}

interface Style {
  title: string;
  subtitle: string;
  tempo: number;
  tips: string[];
  bar: (v: ReturnType<typeof voices>, next: ReturnType<typeof voices> | null, i: number) => { rh: string; rf: string; lh: string; lf: string };
}

const rep = (s: string, n: number) => Array(n).fill(s).join(" ");

export const STYLES: Style[] = [
  {
    title: "Accordi tenuti",
    subtitle: "Solo destra: un accordo per battuta",
    tempo: 70,
    tips: [
      "La destra suona i quattro accordi nei rivolti indicati: le dita si spostano il meno possibile e le note comuni restano ferme.",
      "Conta 1-2-3-4 e cambia accordo esattamente sull'1, senza staccare la mano prima del tempo.",
    ],
    bar: (v) => ({ rh: chordTok(v.rh, 16), rf: rhFing(v.rhM).join("/"), lh: "r:16", lf: "" }),
  },
  {
    title: "Accordo e basso",
    subtitle: "Destra tenuta, sinistra sulla fondamentale",
    tempo: 70,
    tips: [
      "La sinistra aggiunge la fondamentale dell'accordo nel registro grave, insieme alla destra sull'1.",
      "Le due mani attaccano insieme: ascolta che le note partano nello stesso istante.",
    ],
    bar: (v) => ({ rh: chordTok(v.rh, 16), rf: rhFing(v.rhM).join("/"), lh: `${v.bass}:16`, lf: "5" }),
  },
  {
    title: "Accordi in semiminime",
    subtitle: "Destra sui quattro tempi, basso tenuto",
    tempo: 80,
    tips: [
      "La destra ripete l'accordo su ogni tempo; la sinistra tiene la fondamentale per tutta la battuta.",
      "Polso morbido: l'accordo si ripete con un piccolo rimbalzo, senza irrigidire le dita.",
    ],
    bar: (v) => {
      const f = rhFing(v.rhM).join("/");
      return { rh: rep(chordTok(v.rh, 4), 4), rf: rep(f, 4), lh: `${v.bass}:16`, lf: "5" };
    },
  },
  {
    title: "Fondamentale e quinta",
    subtitle: "Basso alternato in minime",
    tempo: 80,
    tips: [
      "La sinistra suona la fondamentale sul primo tempo e la quinta sul terzo: è il basso più comune del pop.",
      "La mano sinistra resta ferma: il 5 sulla fondamentale, l'1 sulla quinta.",
    ],
    bar: (v) => {
      const f = rhFing(v.rhM).join("/");
      return { rh: rep(chordTok(v.rh, 4), 4), rf: rep(f, 4), lh: `${v.bass}:8 ${v.fifth}:8`, lf: "5 1" };
    },
  },
  {
    title: "Ritmo 3 + 3 + 2",
    subtitle: "Ottave alla sinistra, destra sincopata",
    tempo: 80,
    tips: [
      "La destra suona sull'1, sul «e» del 2 e sul 4: conta 1-e-2-e-3-e-4-e e attacca su 1, «e» del 2 e 4 (3 + 3 + 2 crome).",
      "La sinistra suona la fondamentale in ottava (5 e 1) e la tiene per tutta la battuta.",
    ],
    bar: (v) => {
      const f = rhFing(v.rhM).join("/");
      return { rh: `${chordTok(v.rh, 6)} ${chordTok(v.rh, 6)} ${chordTok(v.rh, 4)}`, rf: rep(f, 3), lh: `${v.bass}+${v.oct}:16`, lf: "5/1" };
    },
  },
  {
    title: "Accordo spezzato alla destra",
    subtitle: "Crome basso – centro – alto – centro",
    tempo: 80,
    tips: [
      "La destra suona le note dell'accordo una alla volta, in crome: bassa, centrale, alta, centrale, due volte per battuta.",
      "Le dita restano sulle tre note dell'accordo: non serve spostare la mano dentro la battuta.",
    ],
    bar: (v) => {
      const f = rhFing(v.rhM);
      const seq = [0, 1, 2, 1, 0, 1, 2, 1];
      return { rh: seq.map((k) => `${v.rh[k]}:2`).join(" "), rf: seq.map((k) => f[k]).join(" "), lh: `${v.bass}:16`, lf: "5" };
    },
  },
  {
    title: "Arpeggio della sinistra",
    subtitle: "Sinistra 1 – 5 – 8 – 5 in crome",
    tempo: 80,
    tips: [
      "La sinistra suona fondamentale, quinta, ottava e quinta in crome (diteggiatura 5 – 2 – 1 – 2); la destra tiene l'accordo per due tempi.",
      "Esercita prima la sinistra da sola finché il movimento è regolare, poi aggiungi la destra.",
    ],
    bar: (v) => {
      const f = rhFing(v.rhM).join("/");
      const lh = [v.bass, v.fifth, v.oct, v.fifth];
      return { rh: rep(chordTok(v.rh, 8), 2), rf: rep(f, 2), lh: [...lh, ...lh].map((n) => `${n}:2`).join(" "), lf: "5 2 1 2 5 2 1 2" };
    },
  },
  {
    title: "Basso albertino alla destra",
    subtitle: "Crome basso – alto – centro – alto",
    tempo: 85,
    tips: [
      "Il disegno di Alberti: nota bassa, alta, centrale, alta. Il pollice e il mignolo si alternano con il dito centrale.",
      "La sinistra suona la fondamentale in ottava sul primo tempo e la quinta sul terzo.",
    ],
    bar: (v) => {
      const f = rhFing(v.rhM);
      const seq = [0, 2, 1, 2, 0, 2, 1, 2];
      return { rh: seq.map((k) => `${v.rh[k]}:2`).join(" "), rf: seq.map((k) => f[k]).join(" "), lh: `${v.bass}+${v.oct}:8 ${v.fifth}:8`, lf: "5/1 1" };
    },
  },
  {
    title: "Pop rock in crome",
    subtitle: "Accordi e ottave ribattuti in crome",
    tempo: 90,
    tips: [
      "Tutte e due le mani ribattono in crome: accordo alla destra, ottava alla sinistra. Accento leggero sul 2 e sul 4.",
      "Suona dal polso, non dalle braccia, e resta rilassato: è un esercizio di resistenza.",
    ],
    bar: (v) => {
      const f = rhFing(v.rhM).join("/");
      return { rh: rep(chordTok(v.rh, 2), 8), rf: rep(f, 8), lh: rep(`${v.bass}+${v.oct}:2`, 8), lf: rep("5/1", 8) };
    },
  },
  {
    title: "Anticipo",
    subtitle: "L'accordo successivo arriva in anticipo, sul «e» del 4",
    tempo: 85,
    tips: [
      "Ritmo 3 + 3 + 2, ma l'ultima croma della battuta suona già l'accordo seguente e lo lega oltre la stanghetta (l'«anticipo» tipico del pop).",
      "Sull'1 della battuta dopo non si ribatte: l'accordo è già lì. Conta ad alta voce per non perdere il primo tempo.",
    ],
    bar: (v, n) => {
      // dalla seconda battuta il primo accordo è il prolungamento della legatura (non si ribatte)
      const f = rhFing(v.rhM).join("/");
      if (!n) return { rh: `${chordTok(v.rh, 6)} ${chordTok(v.rh, 6)} ${chordTok(v.rh, 4)}`, rf: rep(f, 3), lh: `${v.bass}:6 ${v.bass}:6 ${v.bass}:4`, lf: "5 5 5" };
      return {
        rh: `${chordTok(v.rh, 6)} ${chordTok(v.rh, 6)} ${chordTok(v.rh, 2)} ${chordTok(n.rh, 2, true)}`,
        rf: [f, f, f, rhFing(n.rhM).join("/")].join(" "),
        lh: `${v.bass}:6 ${v.bass}:6 ${v.bass}:2 ${n.bass}_:2`,
        lf: "5 5 5 5",
      };
    },
  },
  {
    title: "Arpeggio fra le mani",
    subtitle: "La sinistra suona fondamentale e quinta, la destra continua",
    tempo: 75,
    tips: [
      "Un unico arpeggio passa da una mano all'altra: la sinistra suona fondamentale e quinta e le tiene; la destra prosegue con le tre note dell'accordo, sale e ridiscende.",
      "Usa il pedale di risonanza: cambialo sull'1 di ogni battuta, appena dopo l'attacco del basso.",
    ],
    bar: (v) => {
      const f = rhFing(v.rhM);
      const seq = [0, 1, 2, 1, 0, 1];
      return {
        rh: `r:4 ${seq.map((k) => `${v.rh[k]}:2`).join(" ")}`,
        rf: seq.map((k) => f[k]).join(" "),
        lh: `${v.bass}:2 ${v.fifth}:14`,
        lf: "5 1",
      };
    },
  },
];

/** le parti (una per modo di suonare) per un giro di quattro accordi */
export function fourChordParts(chords: FourChord[]): Part[] {
  const vs = chords.map(voices);
  return STYLES.map((st, k) => {
    const measures: Measure[] = vs.map((v, i) => ({
      chords: [chords[i].name],
      ...st.bar(v, i < vs.length - 1 ? vs[i + 1] : null, i),
    }));
    return {
      id: k + 1,
      title: `${k + 1} · ${st.title}`,
      subtitle: st.subtitle,
      focus: `Livello ${k + 1} di ${STYLES.length}`,
      tempo: st.tempo,
      firstMeasure: 1,
      swing: false,
      tips: st.tips,
      measures,
    };
  });
}

/** descrizione del rivolto usato dalla destra (per i consigli) */
export function inversionName(c: FourChord) {
  const r = pc(rootOf(c.name));
  const low = pc(c.rh[0]);
  return low === r ? "stato fondamentale" : (low - r + 12) % 12 === 7 ? "secondo rivolto" : "primo rivolto";
}
