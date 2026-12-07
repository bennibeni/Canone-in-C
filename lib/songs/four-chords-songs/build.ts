// «4 Chords Songs»: brani costruiti su un giro della sezione «4 Chords».
// Ogni brano dichiara il suo giro: se il giro non esiste in «4 Chords», o una battuta usa un accordo
// che non è nel giro, il caricamento si ferma con un errore.
import type { Measure, Part, Song } from "../../score";
import { FOUR_CHORDS } from "../four-chords";
import { above, minor, place, rootOf } from "../four-chords/styles";

export interface FourChordSongDef {
  slug: string;
  title: string;
  composer: string;
  credit: string;
  /** il giro di «4 Chords», nell'ordine (es. ["C", "G", "Am", "F"]) */
  giro: string[];
  /** accordi di ogni battuta (uno = tutta la battuta, due = mezza ciascuno) */
  bars: string[][];
  /** melodia della destra, una battuta per elemento (facoltativa: senza, la destra tace) */
  melody?: { rh: string; rf?: string }[];
  tempo: number;
  swing?: boolean;
  /** tonalità in cui sono scritte le note (default "C"; per un brano minore la maggiore relativa) */
  key?: string;
  /** maggiore (default) o minore: cambia solo il nome mostrato della tonalità */
  mode?: "major" | "minor";
  /** 3 = 3/4 (default 4/4); in 3/4 un solo accordo per battuta */
  beats?: 3 | 4;
  /** la prima battuta è un levare: `bars[0]` è [] e la sinistra tace */
  pickup?: boolean;
  /** carattere del brano: segna con ★ gli accompagnamenti più adatti (nessuno viene nascosto) */
  style?: SongStyle;
  tips?: string[];
}

export type SongStyle = "ballata" | "folk" | "classico" | "jazz" | "rock" | "reggae";
const STYLE_NAME: Record<SongStyle, string> = { ballata: "una ballata", folk: "un brano folk", classico: "un brano classico", jazz: "un brano jazz tradizionale", rock: "un brano rock", reggae: "un reggae" };

/** contesto di un accordo: le note della tonalità del brano e il numero della battuta */
interface Ctx {
  scale: Set<number>;
  bar: number;
}

/** i modi di suonare il giro con la sola sinistra, in ordine di difficoltà */
interface LhStyle {
  title: string;
  subtitle: string;
  tips: string[];
  /** note e diteggiatura per un accordo lungo `len` sedicesimi (16, 12 o 8) */
  seg: (c: string, len: number, ctx: Ctx) => { lh: string; lf: string };
  /** solo per il 4/4 (nei brani in 3/4 il disegno si spezzerebbe) */
  only4?: boolean;
  /** solo per il 3/4 */
  only3?: boolean;
  /** stili di brano per cui è particolarmente adatto (★) */
  fits?: SongStyle[];
}

/** sceglie fra due intervalli (in semitoni sopra la fondamentale) quello che appartiene alla tonalità */
function inScale(r: string, opts: [number, number], steps: number, scale?: Set<number>) {
  const pick = scale ? opts.find((x) => scale.has((pcOf(r) + x) % 12)) ?? opts[0] : opts[0];
  return above(r, pick, steps);
}
const pcOf = (n: string) => (SEMI[n[0]] + (n[1] === "#" ? 1 : n[1] === "b" ? -1 : 0) + 12) % 12;
/** le note della scala maggiore di `key` (per un brano minore, la maggiore relativa) */
const scaleOf = (key: string) => new Set([0, 2, 4, 5, 7, 9, 11].map((x) => (pcOf(key) + x) % 12));

function lhVoices(c: string, scale?: Set<number>) {
  const r = rootOf(c);
  const bass = place(r, 40); // fondamentale tra Mi2 e Re♯3
  const oct = place(r, bass.m + 1);
  const fifth = place(above(r, 7, 4), bass.m + 1);
  const third = above(r, minor(c) ? 3 : 4, 2);
  // triade in stato fondamentale nel registro centrale (dal La2 in su)
  // negli accordi di settima (Sol7, Do7) la quinta lascia il posto alla settima minore
  const top = /[^j]7$/.test(c) ? above(r, 10, 6) : above(r, 7, 4);
  const tr = place(r, top === above(r, 7, 4) ? 45 : 40); // con la settima l'accordo è più largo: un po' più in basso
  const t3 = place(third, tr.m + 1);
  const t5 = place(top, t3.m + 1);
  // triade un'ottava sopra il basso, per il ritmo in levare
  const ur = oct;
  const u3 = place(third, ur.m + 1);
  const u5 = place(top, u3.m + 1);
  // note sopra il basso per arpeggi e bassi «camminanti»: terza, sesta, settima minore
  const third3 = place(third, bass.m + 1);
  // sesta e settima scelte fra le note della tonalità (Lam in Do: Fa, non Fa♯)
  const sixth = place(inScale(r, [9, 8], 5, scale), bass.m + 1);
  const sev = place(/[^j]7$/.test(c) ? above(r, 10, 6) : inScale(r, [10, 11], 6, scale), bass.m + 1);
  // quinta sotto il basso, per il valzer con il basso alternato (non sotto il Mi1)
  const fifthBelow = place(above(r, 7, 4), Math.max(28, bass.m - 12));
  return {
    bass: bass.s, oct: oct.s, fifth: fifth.s, third: third3.s, sixth: sixth.s, sev: sev.s, fifthBelow: fifthBelow.s,
    triad: `${tr.s}+${t3.s}+${t5.s}`, upper: `${ur.s}+${u3.s}+${u5.s}`,
  };
}

/** ripete ciclicamente le note `ns` (dita `fs`) a passi di `step` sedicesimi per `len` sedicesimi */
function cycle(len: number, step: number, ns: string[], fs: string[]) {
  const k = Array.from({ length: len / step }, (_, i) => i % ns.length);
  return { lh: k.map((i) => `${ns[i]}:${step}`).join(" "), lf: k.map((i) => fs[i]).join(" ") };
}

const times = (n: number, toks: string) => Array(n).fill(toks).join(" ");

const BASE_STYLES: LhStyle[] = [
  {
    title: "Fondamentale tenuta",
    subtitle: "Una nota per accordo",
    tips: ["La sinistra suona solo la fondamentale di ogni accordo e la tiene finché l'accordo cambia.", "Tieni il 5 sulla fondamentale e guarda in anticipo dove cade la prossima."],
    seg: (c, len) => ({ lh: `${lhVoices(c).bass}:${len}`, lf: "5" }),
  },
  {
    title: "Ottava",
    subtitle: "Fondamentale raddoppiata all'ottava",
    tips: ["Mignolo e pollice suonano la fondamentale e la sua ottava insieme: la mano resta aperta e si sposta tutta intera.", "Muovi il braccio, non le dita: la forma dell'ottava non cambia mai."],
    seg: (c, len) => { const v = lhVoices(c); return { lh: `${v.bass}+${v.oct}:${len}`, lf: "5/1" }; },
  },
  {
    title: "Fondamentale in semiminime",
    subtitle: "Il basso batte i tempi",
    tips: ["La fondamentale si ripete su ogni tempo: la sinistra diventa il metronomo del brano.", "Note staccate ma non secche; il volume uguale su tutti i tempi."],
    seg: (c, len) => ({ lh: times(len / 4, `${lhVoices(c).bass}:4`), lf: times(len / 4, "5") }),
  },
  {
    title: "Fondamentale e quinta",
    subtitle: "Basso alternato",
    tips: ["Prima metà dell'accordo sulla fondamentale (5), seconda metà sulla quinta (1).", "Con due accordi per battuta ogni nota dura una semiminima; con un accordo per battuta, una minima."],
    seg: (c, len) => {
      const v = lhVoices(c);
      // in 4/4 metà e metà; in 3/4 la fondamentale sul primo tempo e la quinta sugli altri due
      return { lh: len % 8 === 0 ? `${v.bass}:${len / 2} ${v.fifth}:${len / 2}` : `${v.bass}:4 ${v.fifth}:${len - 4}`, lf: "5 1" };
    },
  },
  {
    title: "Ottave spezzate",
    subtitle: "Fondamentale e ottava alternate in crome",
    tips: ["La fondamentale e la sua ottava si alternano in crome, con 5 e 1: la mano resta aperta all'ottava.", "Ruota leggermente il polso invece di sollevare le dita."],
    seg: (c, len) => { const v = lhVoices(c); return { lh: times(len / 4, `${v.bass}:2 ${v.oct}:2`), lf: times(len / 4, "5 1") }; },
  },
  {
    title: "Accordo alla sinistra",
    subtitle: "Triade in stato fondamentale",
    tips: ["La sinistra suona l'accordo completo (fondamentale, terza e quinta) con 5, 3 e 1.", "La forma della mano è la stessa per tutti gli accordi: cambia solo la posizione."],
    seg: (c, len) => ({ lh: `${lhVoices(c).triad}:${len}`, lf: "5/3/1" }),
  },
  {
    title: "Arpeggio 1 – 5 – 8 – 5",
    subtitle: "Fondamentale, quinta, ottava, quinta in crome",
    tips: ["Il disegno più usato nelle ballate: fondamentale, quinta, ottava e di nuovo quinta, con 5 – 2 – 1 – 2.", "La mano non si sposta dentro l'accordo: tieni le dita pronte sulle tre note."],
    seg: (c, len) => {
      const v = lhVoices(c);
      const ns = [v.bass, v.fifth, v.oct, v.fifth], fs = ["5", "2", "1", "2"];
      const k = Array.from({ length: len / 2 }, (_, i) => i % 4);
      return { lh: k.map((i) => `${ns[i]}:2`).join(" "), lf: k.map((i) => fs[i]).join(" ") };
    },
  },
  {
    title: "Basso e accordi in levare",
    subtitle: "Il ritmo reggae: accordo sul «e»",
    tips: ["La fondamentale sul tempo, l'accordo (un'ottava sopra) sui «e» in levare: è il ritmo tipico del reggae.", "Gli accordi in levare sono brevi e leggeri; il basso è più pieno. Salta senza guardare la tastiera."],
    seg: (c, len) => {
      const v = lhVoices(c);
      const n = len / 4 - 1; // tempi dopo il primo
      return { lh: [`${v.bass}:2 ${v.upper}:2`, ...Array(n).fill(`r:2 ${v.upper}:2`)].join(" "), lf: ["5 5/3/1", ...Array(n).fill("5/3/1")].join(" ") };
    },
  },
];

/** accompagnamenti aggiunti: più ritmi e più arpeggi */
const MORE: Record<string, LhStyle> = {
  ottavaAlternata: {
    title: "Ottava alternata",
    subtitle: "Fondamentale grave e acuta in semiminime",
    tips: ["Sui tempi dispari la fondamentale grave (5), sui pari la stessa nota un'ottava sopra (1).", "La mano resta aperta all'ottava: si muove il polso, non le dita."],
    seg: (c, len) => { const v = lhVoices(c); return cycle(len, 4, [v.bass, v.oct], ["5", "1"]); },
  },
  umPa: {
    title: "Basso e accordo",
    subtitle: "«Um-pa»: basso sul tempo forte, accordo sugli altri",
    tips: ["Il basso sul primo tempo, l'accordo sui tempi deboli (in 4/4 il terzo tempo è la quinta). In 3/4 diventa il valzer: basso – accordo – accordo.", "Il salto tra basso e accordo è il cuore dello stride: guarda dove atterra la mano prima di saltare."],
    seg: (c, len) => {
      const v = lhVoices(c);
      const n = len / 4;
      const q = Array.from({ length: n }, (_, i) => (i === 0 ? v.bass : i === 2 && n === 4 ? v.fifth : v.triad));
      return { lh: q.map((x) => `${x}:4`).join(" "), lf: q.map((x) => (x.includes("+") ? "5/3/1" : "5")).join(" ") };
    },
  },
  charleston: {
    title: "Ottave a ritmo 3 + 3 + 2",
    subtitle: "Accenti sincopati del pop",
    tips: ["Le ottave suonano su 1, sul «e» del 2 e sul 4: tre crome + tre crome + due crome.", "Conta ad alta voce 1-e-2-e-3-e-4-e e attacca dove cadono gli accenti."],
    seg: (c, len) => {
      const v = lhVoices(c);
      const d = len === 16 ? [6, 6, 4] : len === 8 ? [3, 3, 2] : [6, 6];
      return { lh: d.map((x) => `${v.bass}+${v.oct}:${x}`).join(" "), lf: d.map(() => "5/1").join(" ") };
    },
  },
  alberti: {
    title: "Basso albertino",
    subtitle: "Fondamentale – quinta – terza – quinta in crome",
    tips: ["Il disegno di Alberti, tipico di Mozart: nota bassa, alta, centrale, alta (dita 5 – 1 – 3 – 1).", "Il pollice ribatte la quinta: tienilo leggero, l'accento va sulla fondamentale."],
    seg: (c, len) => { const v = lhVoices(c); return cycle(len, 2, [v.bass, v.fifth, v.third, v.fifth], ["5", "1", "3", "1"]); },
  },
  arpeggioSale: {
    title: "Arpeggio 1 – 3 – 5 – 8",
    subtitle: "L'accordo sale fino all'ottava in crome",
    tips: ["Fondamentale, terza, quinta e ottava salendo (dita 5 – 3 – 2 – 1), poi si riparte dal basso.", "Il ritorno dall'ottava alla fondamentale è un piccolo salto: prepara il mignolo in anticipo."],
    seg: (c, len) => { const v = lhVoices(c); return cycle(len, 2, [v.bass, v.third, v.fifth, v.oct], ["5", "3", "2", "1"]); },
  },
  tresillo: {
    title: "Basso latino 3 + 3 + 2",
    subtitle: "Il «tresillo»: fondamentale, quinta, ottava",
    tips: ["In ogni mezza battuta: fondamentale (croma puntata), quinta (croma puntata), ottava (croma). È il ritmo di base di molta musica latina e pop.", "Le note puntate sono lunghe: non anticipare la seconda."],
    seg: (c, len) => {
      const v = lhVoices(c);
      const unit = `${v.bass}:3 ${v.fifth}:3 ${v.oct}:2`;
      if (len === 12) return { lh: `${unit} ${v.fifth}:4`, lf: "5 2 1 2" };
      return { lh: times(len / 8, unit), lf: times(len / 8, "5 2 1") };
    },
  },
  rock: {
    title: "Quinta e sesta",
    subtitle: "Il basso del rock'n'roll in crome",
    tips: ["Bicordi in crome: fondamentale + quinta, poi fondamentale + sesta (dita 5/2 e 5/1), alternati. La sesta è quella della tonalità: maggiore o minore a seconda dell'accordo.", "Il mignolo resta fermo sulla fondamentale; si muove solo il dito di sopra."],
    seg: (c, len, ctx) => { const v = lhVoices(c, ctx.scale); return cycle(len, 2, [`${v.bass}+${v.fifth}`, `${v.bass}+${v.sixth}`], ["5/2", "5/1"]); },
  },
  terzine: {
    title: "Arpeggio in terzine",
    subtitle: "Fondamentale – quinta – ottava, tre note per tempo",
    tips: ["Tre note per ogni tempo (terzina): fondamentale, quinta, ottava con 5 – 2 – 1. È l'accompagnamento delle ballate in 12/8.", "Conta «1-e-a, 2-e-a»: le tre note devono essere uguali."],
    seg: (c, len) => { const v = lhVoices(c); return { lh: times(len / 4, `[${v.bass} ${v.fifth} ${v.oct}]:4`), lf: times(len / 4, "5 2 1") }; },
  },
  boogie: {
    title: "Boogie",
    subtitle: "Il basso che sale e scende in crome",
    tips: [
      "Sugli accordi di settima (Sol7, Do7) è il boogie del blues: 1 – 3 – 5 – 6 – 7♭ – 6 – 5 – 3. Sugli altri accordi la versione resta nella tonalità: maggiori 1 – 3 – 5 – 6 – 8 – 6 – 5 – 3, minori 1 – 3♭ – 5 – 7♭ – 8 – 7♭ – 5 – 3♭, con sesta e settima prese dalla scala del brano.",
      "Dita 5 – 4 – 3 – 2 – 1 – 2 – 3 – 4: la mano copre un'ottava senza spostarsi. Con due accordi per battuta si suona solo la salita.",
    ],
    seg: (c, len, ctx) => {
      const v = lhVoices(c, ctx.scale);
      const top = /[^j]7$/.test(c) ? v.sev : v.oct; // la settima minore solo sugli accordi di settima
      const ns = minor(c)
        ? [v.bass, v.third, v.fifth, v.sev, v.oct, v.sev, v.fifth, v.third] // 7♭ dell'accordo minore: è nella tonalità
        : [v.bass, v.third, v.fifth, v.sixth, top, v.sixth, v.fifth, v.third];
      return cycle(len, 2, ns, ["5", "4", "3", "2", "1", "2", "3", "4"]);
    },
  },
  semicrome: {
    title: "Arpeggio in semicrome",
    subtitle: "1 – 5 – 8 – 5 a velocità doppia",
    tips: ["Lo stesso disegno 1 – 5 – 8 – 5 (dita 5 – 2 – 1 – 2), ma in semicrome: quattro note per tempo.", "Inizia lentamente con il metronomo e aumenta il tempo solo quando le note sono regolari."],
    seg: (c, len) => { const v = lhVoices(c); return cycle(len, 1, [v.bass, v.fifth, v.oct, v.fifth], ["5", "2", "1", "2"]); },
  },
};

const valzer: LhStyle = {
  title: "Valzer con basso alternato",
  subtitle: "Basso – accordo – accordo, fondamentale e quinta a battute alterne",
  tips: [
    "Il valzer classico: il basso sul primo tempo, l'accordo sul secondo e sul terzo. Nelle battute dispari il basso è la fondamentale, in quelle pari la quinta sotto.",
    "Il basso alternato dà movimento anche quando l'accordo resta lo stesso per più battute.",
  ],
  only3: true,
  seg: (c, len, ctx) => {
    const v = lhVoices(c);
    const b = ctx.bar % 2 === 0 ? v.bass : v.fifthBelow;
    return { lh: [`${b}:4`, ...Array(len / 4 - 1).fill(`${v.triad}:4`)].join(" "), lf: ["5", ...Array(len / 4 - 1).fill("5/3/1")].join(" ") };
  },
};

/** tutti i modi di accompagnare con la sinistra, in ordine di difficoltà; `fits` = stili di brano adatti (★) */
const B = BASE_STYLES;
const w = (st: LhStyle, fits: SongStyle[], only4 = false): LhStyle => ({ ...st, fits, only4 });
export const LH_STYLES: LhStyle[] = [
  w(B[0], []),
  w(B[1], ["ballata"]),
  w(B[2], []),
  w(MORE.ottavaAlternata, ["folk", "jazz"]),
  w(B[3], ["folk", "reggae"]),
  w(MORE.umPa, ["folk", "jazz", "classico"]),
  w(valzer, ["folk", "classico", "ballata"]),
  w(MORE.charleston, ["rock", "reggae"], true),
  w(B[4], ["rock"]),
  w(B[5], ["ballata"]),
  w(MORE.alberti, ["classico"]),
  w(B[6], ["ballata", "classico"]),
  w(MORE.arpeggioSale, ["ballata", "classico"]),
  w(MORE.tresillo, ["reggae", "rock"], true),
  w(MORE.rock, ["rock"], true),
  w(MORE.terzine, ["ballata"]),
  w(B[7], ["reggae"], true),
  w(MORE.boogie, ["jazz", "rock"], true),
  w(MORE.semicrome, ["classico"]),
];

const it = (c: string) => ({ C: "Do", D: "Re", E: "Mi", F: "Fa", G: "Sol", A: "La", B: "Si" } as Record<string, string>)[c[0]] + c.slice(1).replace("#", "♯").replace(/^b/, "♭");

const NOTE = /([A-G])(#|b)?(\d)/g;
const SEMI: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midis = (s: string) => [...s.matchAll(NOTE)].map((m) => 12 * (+m[3] + 1) + SEMI[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0));
/** se nella stessa battuta la sinistra arriva al tasto più basso della destra o lo supera (stesso tasto o mani
 *  incrociate), la sposta un'ottava sotto; se non si può (sotto il Mi1), toglie dagli accordi le note troppo alte */
function avoidRight(lh: string, lf: string, rh: string) {
  const r = midis(rh);
  const l = midis(lh);
  if (!r.length || !l.length || Math.max(...l) < Math.min(...r)) return { lh, lf };
  if (Math.min(...l) - 12 >= 28) return avoidRight(lh.replace(NOTE, (_, n: string, acc = "", o: string) => `${n}${acc}${+o - 1}`), lf, rh);
  if (lh.includes("[")) return { lh, lf }; // terzine: lasciate come sono
  const lim = Math.min(...r);
  const fs = lf.split(" ");
  let k = 0;
  const toks = lh.split(" ").map((t) => {
    if (t.startsWith("r")) return t;
    const [notes, dur] = t.split(":");
    const ns = notes.split("+"), ff = (fs[k] ?? "").split("/");
    const keep = ns.map((n, j) => ({ n, f: ff[j] })).filter((x) => midis(x.n)[0] < lim);
    fs[k++] = keep.length ? keep.map((x) => x.f).join("/") : "";
    return keep.length ? `${keep.map((x) => x.n).join("+")}:${dur}` : `r:${dur}`;
  });
  return { lh: toks.join(" "), lf: fs.filter((f) => f !== "").join(" ") };
}

/** l'accordo del giro da cui deriva: la settima si aggiunge all'accordo del giro (Sol7 → Sol, Lam7 → Lam) */
export const baseChord = (c: string) => c.replace(/7$/, "");

export function fourChordSong(d: FourChordSongDef): Song {
  const giro = FOUR_CHORDS.find((s) => s.progression.join(" ") === d.giro.join(" "));
  if (!giro) throw new Error(`«4 Chords Songs» – ${d.title}: il giro ${d.giro.join(" – ")} non esiste nella sezione «4 Chords»`);
  const B = 4 * (d.beats ?? 4); // sedicesimi per battuta
  d.bars.forEach((b, i) => {
    if (b.length === 0 && i === 0 && d.pickup) return;
    const max = d.beats === 3 ? 1 : 2;
    if (b.length < 1 || b.length > max) throw new Error(`«4 Chords Songs» – ${d.title}: la battuta ${i + 1} deve avere ${max === 1 ? "un accordo" : "uno o due accordi"}`);
    for (const c of b) if (!d.giro.includes(baseChord(c))) throw new Error(`«4 Chords Songs» – ${d.title}: l'accordo ${c} della battuta ${i + 1} non è nel giro ${d.giro.join(" – ")}`);
  });
  if (d.melody && d.melody.length !== d.bars.length) throw new Error(`«4 Chords Songs» – ${d.title}: la melodia ha ${d.melody.length} battute, gli accordi ${d.bars.length}`);
  d.melody?.forEach((m, i) => {
    if (!m.rf) return;
    const notes = m.rh.replace(/[[\]]/g, " ").split(/\s+/).filter((t) => /^[A-G]/.test(t)).length;
    const fingers = m.rf.trim().split(/\s+/).length;
    if (notes !== fingers) throw new Error(`«4 Chords Songs» – ${d.title}: alla battuta ${i + 1} la destra ha ${notes} note e ${fingers} dita`);
  });

  // in 3/4 restano fuori i disegni pensati per il 4/4; il valzer c'è solo in 3/4
  const styles = LH_STYLES.filter((st) => (d.beats === 3 ? !st.only4 : !st.only3));
  const scale = scaleOf(d.key ?? "C");
  const star = (st: LhStyle) => !!d.style && !!st.fits?.includes(d.style);
  const parts: Part[] = styles.map((st, k) => ({
    id: k + 1,
    title: `${k + 1} · ${st.title}`,
    // evidenziata nei pulsanti delle parti (★ e colore ambra)
    recommended: star(st),
    subtitle: st.subtitle,
    focus: `Sinistra, livello ${k + 1} di ${styles.length}`,
    tempo: d.tempo,
    firstMeasure: 1,
    swing: d.swing ?? false,
    pickup: d.pickup,
    tips: st.tips,
    measures: d.bars.map((b, i): Measure => {
      const segs = b.length ? b.map((c) => st.seg(c, B / b.length, { scale, bar: i - (d.pickup ? 1 : 0) })) : [{ lh: `r:${B}`, lf: "" }];
      return {
        chords: b,
        rh: d.melody?.[i].rh ?? `r:${B}`,
        rf: d.melody?.[i].rf ?? "",
        ...avoidRight(segs.map((x) => x.lh).join(" "), segs.map((x) => x.lf).join(" "), d.melody?.[i].rh ?? ""),
      };
    }),
  }));

  return {
    slug: d.slug,
    title: d.title,
    composer: d.composer,
    credit: d.credit,
    collection: ((n) => (n >= 4 ? "fourchordsongs" : n === 3 ? "threechordsongs" : "twochordsongs"))(new Set(d.bars.flat().map(baseChord)).size),
    mode: d.mode ?? "major",
    videoKey: d.key ?? "C",
    baseKey: d.key ?? "C",
    // gli accordi che il brano suona davvero, nell'ordine in cui compaiono; il giro resta nel link e nei consigli
    progression: [...new Set(d.bars.flat())],
    beats: d.beats,
    links: [{ label: `Il giro ${d.giro.map(it).join(" – ")} in «4 Chords»`, url: `/${giro.slug}` }],
    fullTips: [
      `Giro di «4 Chords»: ${d.giro.map(it).join(" – ")}. Le ${styles.length} parti sono modi diversi di accompagnare con la sinistra, dal più semplice al più difficile.`,
      ...(d.style ? [`È ${STYLE_NAME[d.style]}: gli accompagnamenti più adatti sono evidenziati in ambra con ★ (${styles.filter(star).map((st) => st.title).join(", ")}). Gli altri restano come esercizio.`] : []),
      ...(d.tips ?? []),
    ],
    parts,
  };
}
