"use client";

import { useEffect, useRef, useState } from "react";
import type { BuiltPart, Hand, ScoreNote } from "@/lib/score";
import type { LabelMode } from "@/lib/notes";

interface Props {
  built: BuiltPart;
  /** note che stanno suonando o che l'app attende: chiavi "mano:inizio" */
  live: Set<string>;
  measure: number;
  playing: boolean;
  labelMode: LabelMode;
  loop: [number, number] | null;
  onSelect: (m: number, extend: boolean) => void;
  /** mostra una sola riga (coppia di pentagrammi) alla volta, quella della battuta corrente */
  singleRow: boolean;
  /** frecce della vista a riga singola: porta la posizione alla battuta indicata */
  onGoToMeasure: (m: number) => void;
}

// durata in sedicesimi → durata VexFlow
import { VF_DUR } from "@/lib/notation";

const TOP = 78; // spazio sopra il pentagramma di violino (tagli addizionali)
const GAP = 118; // distanza tra violino e basso
const ROW_H = TOP + GAP + 120;
const LEFT = 14;

/** durata da disegnare: per le note dei gruppi irregolari quella scritta (la croma della terzina), non quella reale */
const writtenDur = (n: { dur: number; tuplet?: { written: number } }) => (n.tuplet ? n.tuplet.written : n.dur);

/** una durata senza figura unica (es. 10 = croma + minima) si scrive come note legate:
 *  prima fino al movimento successivo, poi le figure più lunghe possibili */
const tiedPieces = (start: number, dur: number): number[] => {
  const off = ((start % 4) + 4) % 4;
  const crosses = off > 0 && off + dur > 4;
  // figura unica se esiste, salvo le note che attraversano il movimento partendo da una semicroma dispari o puntate
  if (VF_DUR[dur] && !(crosses && (off % 2 === 1 || dur === 3))) return [dur];
  const vals = [16, 12, 8, 6, 4, 3, 2, 1];
  const out: number[] = [];
  let pos = start;
  let left = dur;
  const toBeat = (4 - (((pos % 4) + 4) % 4)) % 4;
  if (toBeat && toBeat < left && Number.isInteger(toBeat)) {
    out.push(toBeat);
    pos += toBeat;
    left -= toBeat;
  }
  while (left > 0) {
    const v = vals.find((x) => x <= left + 1e-9) ?? left;
    out.push(v);
    left -= v;
  }
  return out;
};

/** "F#5" → "f#/5" */
const vfKey = (label: string) => {
  const m = /^([A-G])(##|#|bb|b)?(-?\d)$/.exec(label)!;
  return `${m[1].toLowerCase()}${m[2] ?? ""}/${m[3]}`;
};

interface Layout {
  rows: number;
  perRow: number;
  measureBox: { x: number; y: number; w: number; h: number }[];
}

export function SheetMusic({ built, live, measure, playing, labelMode, loop, onSelect, singleRow, onGoToMeasure }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [layout, setLayout] = useState<Layout | null>(null);
  const elems = useRef<Map<string, Element[]>>(new Map());
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // larghezza disponibile
  useEffect(() => {
    const el = wrapRef.current!;
    let t: ReturnType<typeof setTimeout> | undefined;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => setWidth(Math.floor(el.clientWidth)), 120);
    });
    ro.observe(el);
    setWidth(Math.floor(el.clientWidth));
    return () => {
      ro.disconnect();
      clearTimeout(t);
    };
  }, []);

  // disegno dello spartito
  useEffect(() => {
    if (!width) return;
    let cancelled = false;
    (async () => {
      const VF = await import("vexflow/bravura");
      try {
        await document.fonts.load("30px Bravura");
      } catch {}
      if (cancelled) return;
      const { Renderer, Stave, StaveNote, GhostNote, GraceNote, GraceNoteGroup, Voice, Formatter, Beam, Accidental, Dot, StaveConnector, FretHandFinger, Modifier, Tuplet, StaveTie, Tremolo } = VF;

      const host = hostRef.current!;
      host.innerHTML = "";
      elems.current = new Map();

      const keySig = built.key.id;
      const nAcc = Math.abs([0, -5, 2, -3, 4, -1, 6, 1, -4, 3, -2, 5][["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"].indexOf(keySig)] ?? 0);
      const dense = built.notes.some((n) => n.dur < 2 && !n.grace);
      const minW = dense ? 330 : 230;
      const perRow = Math.max(1, Math.min(4, Math.floor((width - LEFT * 2) / minW)));
      const total = built.part.measures.length;
      const rows = Math.ceil(total / perRow);
      const H = rows * ROW_H + 10;

      const renderer = new Renderer(host, Renderer.Backends.SVG);
      renderer.resize(width, H);
      const ctx = renderer.getContext();
      const svg = host.querySelector("svg")!;

      const measureBox: Layout["measureBox"] = [];
      const firstExtra = 52 + nAcc * 10;
      const timeExtra = 26;

      // legature tra note diverse ("_"), anche da una battuta all'altra: ultima nota aperta per mano, voce e altezza
      type TieEnd = { sn: InstanceType<typeof StaveNote>; idx: number; row: number };
      const openTies = new Map<string, TieEnd>();
      for (let r = 0; r < rows; r++) {
        const y = r * ROW_H;
        const ms = Array.from({ length: Math.min(perRow, total - r * perRow) }, (_, i) => r * perRow + i);
        const changesTime = (m: number) => m === 0 || built.measureSignatures[m] !== built.measureSignatures[m - 1];
        const usable = width - LEFT * 2 - firstExtra - ms.filter(changesTime).length * timeExtra;
        const mw = usable / perRow;
        let x = LEFT;
        ms.forEach((m, i) => {
          const isFirst = i === 0;
          const w = mw + (isFirst ? firstExtra : 0) + (changesTime(m) ? timeExtra : 0);
          const treble = new Stave(x, y + TOP - 40, w);
          const bass = new Stave(x, y + TOP - 40 + GAP, w);
          if (isFirst) {
            treble.addClef("treble").addKeySignature(keySig);
            bass.addClef("bass").addKeySignature(keySig);
          }
          if (changesTime(m)) {
            treble.addTimeSignature(built.measureSignatures[m]);
            bass.addTimeSignature(built.measureSignatures[m]);
          }
          if (m === total - 1) {
            treble.setEndBarType(VF.BarlineType.END);
            bass.setEndBarType(VF.BarlineType.END);
          }
          treble.setContext(ctx).draw();
          bass.setContext(ctx).draw();
          if (isFirst) {
            new StaveConnector(treble, bass).setType("brace").setContext(ctx).draw();
            new StaveConnector(treble, bass).setType("singleLeft").setContext(ctx).draw();
          }
          new StaveConnector(treble, bass)
            .setType(m === total - 1 ? "boldDoubleRight" : "singleRight")
            .setContext(ctx)
            .draw();

          // note della battuta, raggruppate per attacco (accordi)
          // seconda voce (rh2/lh2): gambi in giù, la prima voce in su; pause della seconda voce invisibili
          const tieNeeds: { from: TieEnd; sn: InstanceType<typeof StaveNote>; idx: number }[] = [];
          const hasV2 = (hand: Hand) => built.notes.some((n) => n.measure === m && n.hand === hand && n.voice === 2);
          const build = (hand: Hand, clef: "treble" | "bass", v: 1 | 2 = 1) => {
            const two = hasV2(hand);
            // con due voci: gambi in su per la voce più acuta, in giù per l'altra
            const avg = (w: 1 | 2) => {
              const ns = built.notes.filter((n) => n.measure === m && n.hand === hand && (n.voice ?? 1) === w && !n.grace);
              return ns.reduce((a, n) => a + n.midi, 0) / Math.max(1, ns.length);
            };
            const upper: 1 | 2 = two && avg(2) > avg(1) ? 2 : 1;
            const stem = two ? { stemDirection: v === upper ? 1 : -1 } : { autoStem: true };
            const groups: ScoreNote[][] = [];
            for (const n of built.notes) {
              if (n.measure !== m || n.hand !== hand || (n.voice ?? 1) !== v || n.grace) continue;
              const g = groups[groups.length - 1];
              if (g && g[0].start === n.start) g.push(n);
              else groups.push([n]);
            }
            const notes = groups.map((g) => {
              g.sort((a, b) => a.midi - b.midi);
              const wd = writtenDur(g[0]);
              const pieces = g[0].tuplet || !Number.isInteger(wd) ? [wd] : tiedPieces(g[0].start - built.measureStarts[m], wd);
              const mk = (d: number) => {
                const vd = VF_DUR[d] ?? "8";
                const x = new StaveNote({ keys: g.map((n) => vfKey(n.label)), duration: vd, clef, ...stem });
                if (vd.endsWith("d")) Dot.buildAndAttach([x], { all: true });
                if (g[0].trem) x.addModifier(new Tremolo(3), 0);
                return x;
              };
              const sn = mk(pieces[0]);
              // le parti legate che seguono la prima
              const tied: { sn: InstanceType<typeof StaveNote>; start: number }[] = [];
              let at = g[0].start + pieces[0];
              for (const d of pieces.slice(1)) {
                tied.push({ sn: mk(d), start: at });
                at += d;
              }
              // legature "_": chiude quelle aperte verso queste note, apre quelle che partono da qui
              const lastSn = tied.length ? tied[tied.length - 1].sn : sn;
              g.forEach((n, k) => {
                const tk = `${hand}:${v}:${n.midi}`;
                if (n.tied) {
                  const from = openTies.get(tk);
                  if (from) tieNeeds.push({ from, sn, idx: k });
                  openTies.delete(tk);
                }
                if (n.tieNext) openTies.set(tk, { sn: lastSn, idx: k, row: r });
              });
              // acciaccature prima della nota
              const gr = built.notes.filter((n) => n.grace && n.hand === hand && (n.voice ?? 1) === v && n.graceOf === g[0].start);
              if (gr.length) {
                // una nota piccola per ogni passo (le acciaccature in sequenza diventano semicrome)
                const steps = [...new Set(gr.map((n) => n.graceN ?? 1))].sort((a, b) => b - a);
                const gns = steps.map((st) => {
                  const ns = gr.filter((n) => (n.graceN ?? 1) === st);
                  const gn = new GraceNote({ keys: ns.map((n) => vfKey(n.label)), duration: steps.length > 1 ? "16" : "8", slash: steps.length === 1 });
                  ns.forEach((n, k) => {
                    const acc = /^[A-G](##|#|bb|b)/.exec(n.label)?.[1];
                    if (acc) gn.addModifier(new Accidental(acc), k);
                  });
                  return gn;
                });
                sn.addModifier(new GraceNoteGroup(gns, true).beamNotes(), 0);
              }
              if (labelMode === "fingers") {
                g.forEach((n, k) => {
                  if (!n.finger) return;
                  const f = new FretHandFinger(String(n.finger));
                  f.setPosition(hand === "R" ? Modifier.Position.ABOVE : Modifier.Position.BELOW);
                  sn.addModifier(f, k);
                });
              }
              return { sn, key: `${hand}:${g[0].start}`, start: g[0].start, tuplet: g[0].tuplet, tied };
            });
            // pause della battuta (in mezzo al pentagramma)
            const rests = built.rests
              .filter((r) => r.measure === m && r.hand === hand && (r.voice ?? 1) === v)
              .map((r) => ({
                sn:
                  v === 2
                    ? (new GhostNote({ duration: VF_DUR[writtenDur(r)] ?? "8" }) as unknown as InstanceType<typeof StaveNote>)
                    : new StaveNote({ keys: [clef === "treble" ? (two ? (v === upper ? "d/5" : "e/4") : "b/4") : two ? (v === upper ? "f/3" : "g/2") : "d/3"], duration: (VF_DUR[writtenDur(r)] ?? "8") + "r", clef }),
                start: r.start,
                tuplet: r.tuplet,
              }));
            const tiedTicks = notes.flatMap((x) => x.tied.map((t) => ({ sn: t.sn, start: t.start, tuplet: undefined })));
            const sorted = [...notes, ...tiedTicks, ...rests].sort((a, b) => a.start - b.start);
            // legature tra le parti di una stessa nota
            const ties = notes.flatMap((x) => {
              const chain = [x.sn, ...x.tied.map((t) => t.sn)];
              const idx = x.sn.getKeys().map((_, k) => k);
              return chain.slice(1).map((b, k) => new StaveTie({ firstNote: chain[k], lastNote: b, firstIndexes: idx, lastIndexes: idx }));
            });
            const ticks = sorted.map((x) => x.sn);
            // gruppi irregolari (terzine…): vanno creati prima di formattare, perché cambiano la durata delle note
            const tupletGroups = new Map<string, typeof sorted>();
            for (const x of sorted) {
              if (!x.tuplet) continue;
              const arr = tupletGroups.get(x.tuplet.id) ?? [];
              arr.push(x);
              tupletGroups.set(x.tuplet.id, arr);
            }
            const tuplets = [...tupletGroups.values()]
              // le pause invisibili della seconda voce non hanno gambo: restano fuori dal gruppo
              .map((arr) => arr.filter((x) => !(x.sn instanceof GhostNote)))
              .filter((arr) => arr.length > 0)
              .map((arr) => {
              const ti = arr[0].tuplet!;
              // nel gruppo con pesi diversi (es. semiminima + croma) il numero di note non è il numero scritto
              return new Tuplet(arr.map((x) => x.sn), { numNotes: ti.num, notesOccupied: ti.occupied, bracketed: arr.some((x) => !(x.sn.getDuration() === "8" || x.sn.getDuration() === "16")) || arr.length < 2 });
            });
            // Il metro nominale deve essere intero; SOFT ammette levare e misure incomplete.
            const voice = new Voice(built.measureSignatures[m]).setMode(Voice.Mode.SOFT);
            voice.addTickables(ticks);
            Accidental.applyAccidentals([voice], keySig);
            return { voice, notes, ticks, tuplets, ties };
          };
          const rh = build("R", "treble");
          const lh = build("L", "bass");
          const rh2 = hasV2("R") ? build("R", "treble", 2) : null;
          const lh2 = hasV2("L") ? build("L", "bass", 2) : null;
          const beamsOf = (x: ReturnType<typeof build> | null, keep: boolean) =>
            x ? Beam.generateBeams(x.ticks.filter((t) => !(t instanceof GhostNote)) as InstanceType<typeof StaveNote>[], keep ? { maintainStemDirections: true } : {}) : [];
          const beams = [
            ...beamsOf(rh, !!rh2),
            ...beamsOf(lh, !!lh2),
            ...beamsOf(rh2, true),
            ...beamsOf(lh2, true),
          ];
          const startX = Math.max(treble.getNoteStartX(), bass.getNoteStartX());
          treble.setNoteStartX(startX);
          bass.setNoteStartX(startX);
          const rv = [rh.voice, ...(rh2 ? [rh2.voice] : [])];
          const lv = [lh.voice, ...(lh2 ? [lh2.voice] : [])];
          new Formatter().joinVoices(rv).joinVoices(lv).format([...rv, ...lv], treble.getNoteEndX() - startX - 12);
          rv.forEach((vc) => vc.draw(ctx, treble));
          lv.forEach((vc) => vc.draw(ctx, bass));
          beams.forEach((b) => b.setContext(ctx).draw());
          [...rh.tuplets, ...lh.tuplets, ...(rh2?.tuplets ?? []), ...(lh2?.tuplets ?? [])].forEach((t) => t.setContext(ctx).draw());
          [...rh.ties, ...lh.ties, ...(rh2?.ties ?? []), ...(lh2?.ties ?? [])].forEach((t) => t.setContext(ctx).draw());
          for (const t of tieNeeds) {
            if (t.from.row === r) {
              new StaveTie({ firstNote: t.from.sn, lastNote: t.sn, firstIndexes: [t.from.idx], lastIndexes: [t.idx] }).setContext(ctx).draw();
            } else {
              // a capo: mezza legatura in fondo alla riga precedente e una all'inizio di questa
              new StaveTie({ firstNote: t.from.sn, lastNote: null, firstIndexes: [t.from.idx], lastIndexes: [t.from.idx] }).setContext(ctx).draw();
              new StaveTie({ firstNote: null, lastNote: t.sn, firstIndexes: [t.idx], lastIndexes: [t.idx] }).setContext(ctx).draw();
            }
          }

          for (const { sn, key, tied } of [...rh.notes, ...lh.notes, ...(rh2?.notes ?? []), ...(lh2?.notes ?? [])]) {
            for (const x of [sn, ...tied.map((t) => t.sn)]) {
              const el = x.getSVGElement();
              if (!el) continue;
              const arr = elems.current.get(key) ?? [];
              arr.push(el);
              elems.current.set(key, arr);
            }
          }
          measureBox[m] = { x, y: y + TOP - 70, w, h: GAP + 140 };
          x += w;
        });
      }

      // riquadri cliccabili delle battute (sotto le note)
      const ns = "http://www.w3.org/2000/svg";
      const layer = document.createElementNS(ns, "g");
      measureBox.forEach((b, m) => {
        const rect = document.createElementNS(ns, "rect");
        rect.setAttribute("x", String(b.x));
        rect.setAttribute("y", String(b.y));
        rect.setAttribute("width", String(b.w));
        rect.setAttribute("height", String(b.h));
        rect.setAttribute("rx", "8");
        rect.setAttribute("class", "sheet-measure");
        rect.setAttribute("stroke", "none");
        rect.setAttribute("pointer-events", "all");
        rect.dataset.m = String(m);
        rect.addEventListener("click", (e) => onSelectRef.current(m, (e as MouseEvent).shiftKey));
        layer.appendChild(rect);
      });
      svg.insertBefore(layer, svg.firstChild);
      setLayout({ rows, perRow, measureBox });
    })();
    return () => {
      cancelled = true;
    };
  }, [built, width, labelMode]);

  // evidenzia le note in esecuzione
  useEffect(() => {
    for (const [key, els] of elems.current) {
      const on = live.has(key);
      for (const el of els) el.classList.toggle(key.startsWith("R") ? "live-R" : "live-L", on);
    }
  }, [live, layout]);

  // battuta corrente e loop
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    host.querySelectorAll<SVGRectElement>("rect.sheet-measure").forEach((r) => {
      const m = Number(r.dataset.m);
      r.classList.toggle("current", m === measure);
      r.classList.toggle("in-loop", !!loop && m >= loop[0] && m <= loop[1]);
    });
  }, [measure, loop, layout]);

  const row = layout ? Math.floor(measure / layout.perRow) : 0;

  // tiene in vista la riga corrente: sempre nella vista a riga singola, durante la riproduzione altrimenti
  useEffect(() => {
    if (!layout) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (singleRow) {
      wrap.scrollTo({ top: row * ROW_H, behavior: playing ? "smooth" : "auto" });
      return;
    }
    if (!playing) return;
    const b = layout.measureBox[measure];
    if (!b) return;
    if (b.y < wrap.scrollTop || b.y + b.h > wrap.scrollTop + wrap.clientHeight) {
      wrap.scrollTo({ top: Math.max(0, b.y - 8), behavior: "smooth" });
    }
  }, [measure, row, playing, layout, singleRow]);

  return (
    <div className="relative">
      <div
        ref={wrapRef}
        className={`sheet-wrap rounded-xl bg-[#fbfaf7] overflow-x-hidden ${singleRow ? "overflow-y-hidden" : "overflow-y-auto"}`}
        style={{ maxHeight: singleRow ? ROW_H : 2 * ROW_H + 20 }}
      >
        <div ref={hostRef} className="sheet" />
      </div>
      {singleRow && layout && layout.rows > 1 && (
        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-lg bg-slate-900/85 px-1.5 py-1 text-xs font-semibold text-slate-200 shadow">
          <button
            onClick={() => onGoToMeasure(Math.max(0, row - 1) * layout.perRow)}
            disabled={row === 0}
            className="w-6 h-6 rounded hover:bg-slate-700 disabled:opacity-30"
            aria-label="Riga precedente"
          >
            ‹
          </button>
          <span className="tabular-nums px-1">
            Riga {row + 1}/{layout.rows}
          </span>
          <button
            onClick={() => onGoToMeasure(Math.min(layout.rows - 1, row + 1) * layout.perRow)}
            disabled={row === layout.rows - 1}
            className="w-6 h-6 rounded hover:bg-slate-700 disabled:opacity-30"
            aria-label="Riga successiva"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
