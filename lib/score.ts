// Modello dei brani e costruzione delle note da suonare.
//
// Notazione delle battute: "NOTA:durata" con durata in sedicesimi (1 semicroma, 2 croma,
// 4 semiminima, 6 semiminima puntata, 8 minima, 12 minima puntata, 16 semibreve).
// Più note insieme: "G2+C4". Pausa: "r:4". Ogni battuta deve sommare 16 (4/4).
// Nella mano sinistra la durata predefinita è la croma.
// Gruppi irregolari (terzine…): "[A4 B4 C#5]:4" = tre note uguali nello spazio di 4 sedicesimi (una semiminima).
// Dentro le parentesi ogni nota può avere un peso relativo ("[A4:2 B4]:4" = semiminima + croma di terzina)
// e ci possono essere pause ("[r A4 B4]:4").
// Acciaccature: "Eb4~C4+E4+C5:4" = Mib piccolo suonato appena prima dell'accordo (insieme: "Eb4+Gb4~…",
// una dopo l'altra: "A#3,B3~C4").
// Tremolo: "E4+G4*:16" = le note dell'accordo si alternano velocemente (in biscrome) per tutta la durata.
// Legatura: "_" dopo una nota ("Eb4+C5_:2" lega il Do, "G4_+Bb4_:2" tutte e due) = la nota continua nella
// nota uguale che segue subito dopo (anche nella battuta successiva), che non viene ribattuta.
// "E4+G4*_:16" = tremolo legato.

export type Hand = "R" | "L";

export interface ScoreNote {
  midi: number;
  start: number; // in sedicesimi dall'inizio della parte
  dur: number; // in sedicesimi
  hand: Hand;
  measure: number; // indice battuta (0-based)
  label: string; // nota scritta nella tonalità scelta, es. "F#5"
  finger?: number; // diteggiatura (1 = pollice … 5 = mignolo)
  /** gruppo irregolare (terzina…) a cui appartiene la nota */
  tuplet?: TupletInfo;
  /** acciaccatura: nota brevissima suonata appena prima di `graceOf` (l'attacco della nota principale) */
  grace?: boolean;
  graceOf?: number;
  /** posizione dell'acciaccatura contando dalla nota principale (1 = l'ultima, subito prima) */
  graceN?: number;
  /** seconda voce della stessa mano (`rh2`/`lh2`): una nota tenuta mentre l'altra voce si muove */
  voice?: 2;
  /** tremolo: la nota è la `i`-esima (dal basso) di `n` note che si alternano in biscrome */
  trem?: { i: number; n: number };
  /** legata alla nota uguale che segue subito dopo (sintassi "_") */
  tieNext?: boolean;
  /** continuazione di una nota legata: non si suona né si attende */
  tied?: boolean;
  /** durata complessiva della nota con le sue continuazioni legate (solo sulla prima nota della catena) */
  hold?: number;
  /** solo per le note «fantasma»: colore del tasto (rosa = `ghost`, giallo = `ghost2`, viola = `ghost3`) */
  tone?: GhostTone;
}

export type GhostTone = "pink" | "yellow" | "purple";

export interface TupletInfo {
  /** identificativo del gruppo, uguale per tutte le note e pause del gruppo */
  id: string;
  /** quante note "scritte" ci sono nel gruppo (3 per la terzina) */
  num: number;
  /** nello spazio di quante (2 per la terzina) */
  occupied: number;
  /** durata scritta della nota, in sedicesimi (2 = croma) */
  written: number;
}

export interface ScoreRest {
  start: number;
  dur: number;
  hand: Hand;
  measure: number;
  tuplet?: TupletInfo;
  voice?: 2;
}

/** Il tempo si conta in unità intere di 1/TICK di sedicesimo e si divide solo alla fine: così le note delle
 *  terzine che cadono nello stesso istante (anche in mani diverse) hanno esattamente lo stesso valore. */
const TICK = 180;
const ticksToSixteenths = (t: number) => t / TICK;

interface Token {
  pitches: string;
  ticks: number;
  tuplet?: TupletInfo;
}

/** potenza di 2 più grande minore del numero di note (terzina → 2, quintina → 4, sestina → 4) */
const occupiedFor = (n: number) => {
  let o = 1;
  while (o * 2 < n) o *= 2;
  return o;
};

/** divide la riga di una battuta in note/pause con la durata in tick, espandendo i gruppi irregolari */
function tokenize(src: string, defDur: number, where: string): Token[] {
  const out: Token[] = [];
  const re = /\[([^\]]*)\]:(\d+)|(\S+)/g;
  let m: RegExpExecArray | null;
  let g = 0;
  while ((m = re.exec(src))) {
    if (m[3]) {
      if (m[3].includes("[") || m[3].includes("]")) throw new Error(`${where}: gruppo scritto male: ${m[3]}`);
      const [pitches, d] = m[3].split(":");
      const duration = d ? Number(d) : defDur;
      if (!Number.isFinite(duration) || duration <= 0 || !Number.isSafeInteger(duration * TICK)) throw new Error(`Durata non valida: ${d}`);
      out.push({ pitches, ticks: duration * TICK });
      continue;
    }
    const total = parseInt(m[2]) * TICK;
    const inner = m[1].trim().split(/\s+/).map((t) => {
      const [pitches, w] = t.split(":");
      return { pitches, w: w ? parseInt(w) : 1 };
    });
    const sumW = inner.reduce((a, x) => a + x.w, 0);
    const occupied = occupiedFor(sumW);
    const id = `${where}#${g++}`;
    for (const x of inner) {
      const ticks = (total * x.w) / sumW;
      if (!Number.isInteger(ticks)) throw new Error(`${where}: il gruppo [${m[1]}] non si divide in parti esatte`);
      out.push({ pitches: x.pitches, ticks, tuplet: { id, num: sumW, occupied, written: (parseInt(m[2]) * x.w) / occupied } });
    }
  }
  return out;
}

export interface Measure {
  /** Indicazione scritta del metro (es. 2/2); i tempi del lettore restano in semiminime. */
  timeSignature?: string;
  /** Numero nello spartito sorgente, anche quando una ripresa lo fa comparire più volte. */
  sourceNumber?: number;
  /** Movimenti della singola battuta; se assente usa Song.beats. */
  beats?: number;
  /** Durata effettiva in sedicesimi, per un levare incompleto. Non cambia l'indicazione di tempo. */
  duration?: number;
  /** accordi della battuta, distribuiti in parti uguali (1 = tutta la battuta, 2 = mezza ciascuno) */
  chords: string[];
  /** Attacchi degli accordi in sedicesimi dalla battuta; se assenti sono equidistanti. */
  chordOffsets?: number[];
  /** Testo associato alla battuta (le strofe delle ripetizioni possono avere righe diverse). */
  lyrics?: string[];
  rh: string;
  lh: string;
  /** diteggiatura della mano destra: un numero per ogni nota o accordo di `rh` (pause escluse) */
  rf?: string;
  /** diteggiatura della mano sinistra; se manca si usa `Song.lhPattern` */
  lf?: string;
  /** Dita delle acciaccature, nell'ordine delle singole note piccole. */
  rgf?: string;
  lgf?: string;
  /** note di un'altra versione del brano (es. dallo spartito) da segnare con un pallino sulla tastiera,
   *  senza suonarle; stessa sintassi di `rh`/`lh`, con le pause che completano la battuta */
  ghost?: string;
  /** seconda serie di note di un'altra versione, mostrate in giallo (stessa sintassi di `ghost`) */
  ghost2?: string;
  /** terza serie di note, mostrate in viola (stessa sintassi di `ghost`) */
  ghost3?: string;
  /** seconda voce della mano destra (stessa sintassi di `rh`, con le pause che completano la battuta):
   *  serve quando la mano tiene una nota mentre le altre dita si muovono */
  rh2?: string;
  rf2?: string;
  /** seconda voce della mano sinistra */
  lh2?: string;
  lf2?: string;
  /** versione alternativa della mano destra (es. una più semplice), scelta con la casella `Song.altLabel` */
  rhAlt?: string;
  rfAlt?: string;
}

export interface VideoDef {
  label: string;
  /** percorso in /public, es. "/videos/…mp4" */
  src: string;
  /** secondo del video in cui cade ogni movimento (4 per battuta), dalla battuta 1 alla fine */
  beats: number[];
}

export interface Part {
  id: number;
  title: string;
  subtitle: string;
  focus: string;
  tips: string[];
  tempo: number; // BPM suggeriti (semiminima)
  measures: Measure[];
  /** la prima battuta è un levare: si chiama "Levare" e le altre si numerano da 1 */
  pickup?: boolean;
  /** numero della prima battuta nel brano (default 1): la parte da sola si numera da 1,
   *  il brano completo numera le battute di seguito e lo mostra anche accanto al contatore della parte */
  firstMeasure?: number;
  videos?: VideoDef[];
  /** «Triplet feel» solo per questa parte (prevale su `Song.swing`) */
  swing?: boolean;
  /** parte consigliata per questo brano (es. l'accompagnamento più adatto): evidenziata nei pulsanti */
  recommended?: boolean;
}

export interface Arranger {
  name: string;
  fullName?: string;
  handle: string;
  about?: string;
  /** pagina con tutti i suoi video */
  videosUrl: string;
  /** ha dato il permesso di usare video e arrangiamenti nell'app */
  permission?: boolean;
  links: { label: string; url: string }[];
}

export interface Song {
  /** Metro scritto, se diverso dall'indicazione in semiminime ricavata da beats. */
  timeSignature?: string;
  slug: string;
  title: string;
  /** il titolo mostra la tonalità ("Canone in Do") */
  titleWithKey?: boolean;
  composer: string;
  credit: string;
  /** autore dell'arrangiamento e dei video, mostrato con i suoi link */
  arranger?: Arranger;
  /** maggiore o minore: cambia solo il nome mostrato della tonalità */
  mode: "major" | "minor" | "dorian";
  /** tonalità (maggiore relativa) in cui sono registrati i video */
  videoKey: string;
  /** tonalità (maggiore relativa) in cui sono scritte le note dei dati (default "C") */
  baseKey?: string;
  progression: string[];
  progressionLabel?: string;
  /** diteggiatura ciclica della sinistra quando la battuta non ha `lf` */
  lhPattern?: number[];
  /** raccolta del menu: "facili" = sezione «Brani facili», "blues" = sezione «Blues», "standards" = sezione «Standards», "midi" = sezione «Da MIDI» (default: brani principali) */
  collection?: "facili" | "blues" | "boogies" | "standards" | "midi" | "spartiti" | "musescore" | "riffs" | "esercizi" | "scales" | "fourchords" | "fourchordsongs" | "threechordsongs" | "twochordsongs";
  /** «Triplet feel»: le crome scritte dritte si suonano lunga-corta (opzione «Swing», attiva di default) */
  swing?: boolean;
  /** registrazione dell'esecuzione (percorso in /public), mostrata con un lettore audio */
  audio?: string;
  /** link esterni al brano (es. un'esecuzione su YouTube), mostrati sotto i riconoscimenti */
  links?: { label: string; url: string }[];
  /** movimenti (semiminime) per battuta: 4 = 4/4 (default), 3 = 3/4 */
  beats?: number;
  /** etichetta della casella che fa suonare `rhAlt`/`rfAlt` al posto di `rh`/`rf` nelle battute che li hanno */
  altLabel?: string;
  fullTips: string[];
  parts: Part[];
}

/** il brano con la mano destra alternativa (`rhAlt`) al posto di quella principale, dove c'è */
export function withAltRight(song: Song): Song {
  return {
    ...song,
    parts: song.parts.map((p) => ({
      ...p,
      measures: p.measures.map((m) => (m.rhAlt !== undefined ? { ...m, rh: m.rhAlt, rf: m.rfAlt } : m)),
    })),
  };
}

const STEP: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

// ---- tonalità --------------------------------------------------------------------
// shift = di quante lettere si sposta la nota (C→D = 1), semis = di quanti semitoni.
export interface KeyDef {
  id: string; // tonica in notazione inglese, es. "F#"
  shift: number;
  semis: number;
  spelling: "mixed" | "sharp" | "flat";
}

export const KEYS: KeyDef[] = [
  { id: "C", shift: 0, semis: 0, spelling: "mixed" },
  { id: "Db", shift: 1, semis: 1, spelling: "flat" },
  { id: "D", shift: 1, semis: 2, spelling: "sharp" },
  { id: "Eb", shift: 2, semis: 3, spelling: "flat" },
  { id: "E", shift: 2, semis: 4, spelling: "sharp" },
  { id: "F", shift: 3, semis: 5, spelling: "flat" },
  { id: "F#", shift: 3, semis: 6, spelling: "sharp" },
  { id: "G", shift: -3, semis: -5, spelling: "sharp" },
  { id: "Ab", shift: -2, semis: -4, spelling: "flat" },
  { id: "A", shift: -2, semis: -3, spelling: "sharp" },
  { id: "Bb", shift: -1, semis: -2, spelling: "flat" },
  { id: "B", shift: -1, semis: -1, spelling: "sharp" },
];

/** trasposizione da applicare ai dati (scritti in `baseId`) per arrivare alla tonalità `target` */
export function relativeKey(baseId: string, target: KeyDef): KeyDef {
  const base = KEYS.find((k) => k.id === baseId) ?? KEYS[0];
  let shift = target.shift - base.shift;
  let semis = target.semis - base.semis;
  if (semis > 6) {
    semis -= 12;
    shift -= 7;
  } else if (semis < -6) {
    semis += 12;
    shift += 7;
  }
  return { id: target.id, shift, semis, spelling: target.spelling };
}

const LETTERS = "CDEFGAB";
const ACC_STR: Record<number, string> = { [-2]: "bb", [-1]: "b", 0: "", 1: "#", 2: "##" };

/** Traspone una nota scritta ("Bb4") nella tonalità: ritorna la nuova grafia ("C5") */
export function transposeSpelled(n: string, key: KeyDef): string {
  if (key.semis === 0) return n;
  const m = /^([A-G])(#|b)?(-?\d)$/.exec(n)!;
  const abs = LETTERS.indexOf(m[1]) + 7 * parseInt(m[3]) + key.shift;
  const letter = ((abs % 7) + 7) % 7;
  const oct = Math.floor(abs / 7);
  const target = noteToMidi(n) + key.semis;
  const natural = STEP[LETTERS[letter]] + (oct + 1) * 12;
  return LETTERS[letter] + ACC_STR[target - natural] + oct;
}

/** Traspone il nome di un accordo ("Am" → "F#m" in Re maggiore) */
export function transposeChord(ch: string, key: KeyDef): string {
  if (key.semis === 0) return ch;
  const m = /^([A-G](?:##|#|bb|b)?)([^/]*)(?:\/([A-G](?:##|#|bb|b)?))?$/.exec(ch);
  if (!m) return ch;
  // traspone una nota senza ottava (con alterazione) mantenendo la grafia diatonica
  const tr = (n: string) => {
    const l = LETTERS.indexOf(n[0]);
    const nl = (((l + key.shift) % 7) + 7) % 7;
    const alt = n.slice(1);
    const src = STEP[n[0]] + (alt.startsWith("#") ? alt.length : -alt.length);
    let acc = (((src + key.semis - STEP[LETTERS[nl]]) % 12) + 12) % 12;
    if (acc > 6) acc -= 12;
    return LETTERS[nl] + ACC_STR[acc];
  };
  return tr(m[1]) + m[2] + (m[3] ? "/" + tr(m[3]) : "");
}

export function noteToMidi(n: string): number {
  const m = /^([A-G])(##|#|bb|b)?(-?\d)$/.exec(n);
  if (!m) throw new Error("Nota non valida: " + n);
  let v = STEP[m[1]] + (m[3] ? (parseInt(m[3]) + 1) * 12 : 0);
  if (m[2]) v += m[2].startsWith("#") ? m[2].length : -m[2].length;
  return v;
}


function parseVoice(
  src: string,
  hand: Hand,
  measure: number,
  offset: number,
  defDur: number,
  fingers: number[][] | null,
  pattern: number[] | undefined,
  key: KeyDef,
  rests: ScoreRest[],
  mlen = 16,
  voice?: 2,
  graceFingers?: number[][] | null
): ScoreNote[] {
  const out: ScoreNote[] = [];
  const where = `Battuta ${measure + 1} (${hand}${voice ?? ""})`;
  let t = offset * TICK; // in tick
  let k = 0; // indice tra le note (pause escluse)
  let gk = 0;
  for (const tok of tokenize(src, defDur, where)) {
    const start = ticksToSixteenths(t);
    const dur = ticksToSixteenths(tok.ticks);
    if (tok.pitches === "r") {
      rests.push({ start, dur, hand, measure, tuplet: tok.tuplet, ...(voice ? { voice } : {}) });
      t += tok.ticks;
      continue;
    }
    // un dito per nota; negli accordi le dita si separano con "/" (es. "5/3/1" per Mi+Sol#+Si)
    const fs = fingers ? fingers[k] ?? [] : pattern ? [pattern[k % pattern.length]] : [];
    let main = tok.pitches;
    if (main.includes("~")) {
      const [gr, rest] = main.split("~");
      main = rest;
      const seq = gr.split(",");
      seq.forEach((step, si) => {
        const graceN = seq.length - si;
        for (const p of step.split("+")) {
          const label = transposeSpelled(p, key);
          const finger = graceFingers?.[gk++]?.[0];
          out.push({ midi: noteToMidi(label), start: Math.max(0, start - 0.25 * graceN), dur: 0.25, hand, measure, label, grace: true, graceOf: start, graceN, ...(finger ? { finger } : {}), ...(voice ? { voice } : {}) });
        }
      });
    }
    // "*_" in fondo: tremolo legato (tutte le note); "*": tremolo
    let isTrem = false;
    let isTie = false;
    if (main.endsWith("*_")) {
      isTrem = isTie = true;
      main = main.slice(0, -2);
    } else if (main.endsWith("*")) {
      isTrem = true;
      main = main.slice(0, -1);
    }
    const tieOne = main.split("+").map((p) => p.endsWith("_"));
    const ps = main.split("+").map((p) => p.replace(/_$/, ""));
    const order = isTrem ? ps.map((p) => noteToMidi(transposeSpelled(p, key))).map((m, j, a) => a.filter((x) => x < m).length) : [];
    ps.forEach((p, j) => {
      const label = transposeSpelled(p, key);
      // senza dita per l'accordo: nella sinistra la nota acuta va al pollice
      const f = fs[j] ?? (j > 0 && hand === "L" && fs.length < 2 ? 1 : undefined);
      out.push({ midi: noteToMidi(label), start, dur, hand, measure, label, finger: f || undefined, tuplet: tok.tuplet, ...(voice ? { voice } : {}), ...(isTrem ? { trem: { i: order[j], n: ps.length } } : {}), ...(isTie || tieOne[j] ? { tieNext: true } : {}) });
    });
    t += tok.ticks;
    k++;
  }
  if (fingers && fingers.length !== k) {
    console.warn(`${where}: ${k} note ma ${fingers.length} diteggiature`);
  }
  if (t - offset * TICK !== mlen * TICK) {
    console.warn(`${where} dura ${ticksToSixteenths(t) - offset} sedicesimi`);
  }
  return out;
}

const nums = (s?: string) => (s ? s.trim().split(/\s+/).map((t) => t.split("/").map(Number)) : null);

export interface BuiltPart {
  part: Part;
  notes: ScoreNote[];
  /** note «fantasma» da `Measure.ghost` (rosa) e `Measure.ghost2` (gialle): tasti colorati, suonate solo a richiesta */
  ghosts: ScoreNote[];
  rests: ScoreRest[];
  length: number; // sedicesimi
  minMidi: number;
  maxMidi: number;
  key: KeyDef;
  /** battuta in cui inizia ciascuna parte (nel brano completo; altrimenti [0]) */
  partStarts: number[];
  /** durata di una battuta in sedicesimi (16 in 4/4, 12 in 3/4) */
  mlen: number;
  /** Confini effettivi delle battute; comprende il confine finale (length). */
  measureStarts: number[];
  measureLengths: number[];
  /** Indicazione di tempo per ciascuna battuta, indipendente dalla durata del levare. */
  measureBeats: number[];
  measureSignatures: string[];
  /** nome di ogni battuta da mostrare ("Levare", "1", "2", …) */
  labels: string[];
  /** battute vere (levare escluso) */
  measureCount: number;
  /** nome di ogni battuta nella numerazione del brano completo (uguale a `labels` nel brano completo) */
  pieceLabels: string[];
}

/** nomi delle battute; `inPiece` = numerazione del brano completo (da firstMeasure), altrimenti da 1 */
const measureLabels = (p: Part, inPiece = false) => {
  const first = inPiece ? (p.firstMeasure ?? 1) : 1;
  return p.measures.map((m, i) => m.sourceNumber !== undefined ? String(m.sourceNumber) : (p.pickup ? (i === 0 ? "Levare" : String(i + first - 1)) : String(i + first)));
};

/** collega le note con "_" alla nota uguale che le segue subito dopo e calcola la durata tenuta */
function linkTies(notes: ScoreNote[]) {
  const next = new Map<ScoreNote, ScoreNote>();
  for (const n of notes) {
    if (!n.tieNext || n.grace) continue;
    const end = n.start + n.dur;
    const c = notes.find((x) => !x.grace && x !== n && x.hand === n.hand && (x.voice ?? 1) === (n.voice ?? 1) && x.midi === n.midi && Math.abs(x.start - end) < 1e-6);
    if (c) {
      c.tied = true;
      next.set(n, c);
    } else {
      console.warn(`Battuta ${n.measure + 1} (${n.hand}): legatura di ${n.label} senza nota dopo`);
    }
  }
  for (const n of notes) {
    if (n.tied || !next.has(n)) continue;
    let hold = n.dur;
    for (let c = next.get(n); c; c = next.get(c)) hold += c.dur;
    n.hold = hold;
  }
}

export function buildPart(
  song: Song,
  source: Part,
  key: KeyDef = KEYS[0],
  partStarts: number[] = [0],
  labels: string[] = measureLabels(source),
  pieceLabels: string[] = measureLabels(source, true)
): BuiltPart {
  // accordi trasposti nella tonalità scelta
  const part: Part = {
    ...source,
    measures: source.measures.map((m) => ({ ...m, chords: m.chords.map((c) => transposeChord(c, key)) })),
  };
  const notes: ScoreNote[] = [];
  const rests: ScoreRest[] = [];
  const ghosts: ScoreNote[] = [];
  const mlen = (song.beats ?? 4) * 4;
  const measureBeats = source.measures.map((m) => m.beats ?? song.beats ?? 4);
  const measureSignatures = source.measures.map((m, i) => m.timeSignature ?? song.timeSignature ?? `${measureBeats[i]}/4`);
  const measureLengths = source.measures.map((m, i) => m.duration ?? measureBeats[i] * 4);
  const measureStarts = [0];
  for (const len of measureLengths) {
    if (!Number.isFinite(len) || len <= 0) throw new Error("Durata di battuta non valida");
    measureStarts.push(measureStarts[measureStarts.length - 1] + len);
  }
  source.measures.forEach((m, i) => {
    const start = measureStarts[i], len = measureLengths[i];
    notes.push(...parseVoice(m.rh, "R", i, start, 4, nums(m.rf), undefined, key, rests, len, undefined, nums(m.rgf)));
    notes.push(...parseVoice(m.lh, "L", i, start, 2, nums(m.lf), song.lhPattern, key, rests, len, undefined, nums(m.lgf)));
    if (m.rh2) notes.push(...parseVoice(m.rh2, "R", i, start, 4, nums(m.rf2), undefined, key, rests, len, 2));
    if (m.lh2) notes.push(...parseVoice(m.lh2, "L", i, start, 2, nums(m.lf2), undefined, key, rests, len, 2));
    if (m.ghost) ghosts.push(...parseVoice(m.ghost, "L", i, start, 4, null, undefined, key, [], len).map((n) => ({ ...n, tone: "pink" as const })));
    if (m.ghost2) ghosts.push(...parseVoice(m.ghost2, "L", i, start, 4, null, undefined, key, [], len).map((n) => ({ ...n, tone: "yellow" as const })));
    if (m.ghost3) ghosts.push(...parseVoice(m.ghost3, "L", i, start, 4, null, undefined, key, [], len).map((n) => ({ ...n, tone: "purple" as const })));
  });
  notes.sort((a, b) => a.start - b.start || a.midi - b.midi);
  linkTies(notes);
  const midis = [...notes, ...ghosts].map((n) => n.midi);
  return {
    part,
    notes,
    ghosts,
    rests,
    length: measureStarts[measureStarts.length - 1],
    mlen,
    measureStarts,
    measureLengths,
    measureBeats,
    measureSignatures,
    minMidi: Math.min(...midis),
    maxMidi: Math.max(...midis),
    key,
    partStarts,
    labels,
    measureCount: labels.filter((l) => l !== "Levare").length,
    pieceLabels,
  };
}

/** Battuta che contiene la posizione musicale, anche con levare o cambi di tempo. */
export function measureAt(built: Pick<BuiltPart, "measureStarts">, pos: number): number {
  const starts = built.measureStarts;
  let lo = 0, hi = starts.length - 1;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (starts[mid] <= pos) lo = mid;
    else hi = mid - 1;
  }
  return Math.max(0, Math.min(starts.length - 2, lo));
}

/** Click sul movimento reale, anche dopo un levare che dura una mezza pulsazione. */
export function metronomeEvents(built: BuiltPart, from: number, to: number) {
  const out: { pos: number; strong: boolean }[] = [];
  const phase = built.labels[0] === "Levare" ? built.measureLengths[0] % 4 : 0;
  for (let p = Math.ceil((from - phase) / 4) * 4 + phase; p < Math.min(0, to); p += 4) {
    out.push({ pos: p, strong: (p - phase) % built.mlen === 0 });
  }
  if (to <= 0) return out;
  for (let i = measureAt(built, Math.max(0, from)); i < built.measureLengths.length && built.measureStarts[i] < to; i++) {
    const pickup = built.labels[i] === "Levare";
    const offset = pickup ? built.measureLengths[i] % 4 : 0;
    for (let p = built.measureStarts[i] + offset; p < built.measureStarts[i + 1] && p < to; p += 4) {
      if (p >= Math.max(0, from)) out.push({ pos: p, strong: !pickup && p === built.measureStarts[i] });
    }
  }
  return out;
}

/** Brano completo: tutte le parti in sequenza */
export function buildFull(song: Song, key: KeyDef = KEYS[0]): BuiltPart {
  const starts: number[] = [];
  let acc = 0;
  for (const p of song.parts) {
    starts.push(acc);
    acc += p.measures.length;
  }
  const all: Part = {
    id: 0,
    title: "Brano completo",
    subtitle: `Le ${song.parts.length} parti di seguito`,
    focus: `${acc} battute`,
    tempo: Math.round(song.parts.reduce((a, p) => a + p.tempo, 0) / song.parts.length),
    tips: song.fullTips,
    measures: song.parts.flatMap((p) => p.measures),
  };
  const labels = song.parts.flatMap((p) => measureLabels(p, true));
  return buildPart(song, all, key, starts, labels, labels);
}

/** nome della tonalità per il menu: maggiore, oppure la relativa minore */
const RELATIVE_MINOR: Record<string, string> = {
  C: "A", Db: "Bb", D: "B", Eb: "C", E: "C#", F: "D", "F#": "D#", G: "E", Ab: "F", A: "F#", Bb: "G", B: "G#",
};
const DORIAN_TONIC: Record<string, string> = {
  C: "D", Db: "Eb", D: "E", Eb: "F", E: "F#", F: "G", "F#": "G#", G: "A", Ab: "Bb", A: "B", Bb: "C", B: "C#",
};
export function modeName(song: Pick<Song, "mode">) {
  return song.mode === "dorian" ? "dorico" : song.mode === "minor" ? "minore" : "maggiore";
}
export function keyTonic(song: Song, keyId: string) {
  return song.mode === "dorian" ? DORIAN_TONIC[keyId] : song.mode === "minor" ? RELATIVE_MINOR[keyId] : keyId;
}

/** titolo mostrato: "Canone in Do", "Preludio in Mi minore" (nei nomi italiani, tonalità dei dati se non indicata) */
export function songTitle(song: Song, keyName: (tonic: string) => string, keyId = song.baseKey ?? "C") {
  if (!song.titleWithKey) return song.title;
  return `${song.title} in ${keyName(keyTonic(song, keyId))}${song.mode === "major" ? "" : ` ${modeName(song)}`}`;
}
