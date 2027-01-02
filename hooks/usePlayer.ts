"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { BuiltPart, GhostTone, Hand, ScoreNote } from "@/lib/score";
import { measureAt, metronomeEvents } from "@/lib/score";
import { getCtx, playClick, playNote, resumeAudio } from "@/lib/audio";

import { preloadNoteCues, playNoteCue, stopNoteCues } from "@/lib/noteCues";

export type Mode = "listen" | "wait";
export type HandSet = { R: boolean; L: boolean };

export interface PlayerOptions {
  built: BuiltPart;
  tempo: number;
  mode: Mode;
  /** mani suonate dall'utente in modalità attesa */
  practice: HandSet;
  loop: [number, number] | null; // battute (incluse), 0-based
  repeat: boolean;
  metronome: boolean;
  countIn: boolean;
  /** suona anche le note «fantasma» dell'altra versione, per colore */
  playGhosts?: Partial<Record<GhostTone, boolean>>;
  /** «Triplet feel»: le crome in levare arrivano a 2/3 del movimento (lunga-corta) */
  swing?: boolean;
  accompanimentCues?: boolean;
  onFinish?: (r: FinishResult) => void;
}

export interface FinishResult {
  mode: Mode;
  practice: HandSet;
  tempo: number;
  full: boolean; // parte intera (senza loop)
}

export type KeyState = "ok" | "bad" | "down";

const LOOKAHEAD = 0.15; // secondi

/** swing: posizione scritta (sedicesimi) → posizione suonata. Crome dritte → lunga-corta (2:1);
 *  le posizioni non intere (terzine) restano dove sono. */
export function swingPos(p: number) {
  const b = Math.floor(p / 4);
  const f = p - b * 4;
  if (Math.abs(f - Math.round(f)) > 1e-6) return p;
  return b * 4 + (f <= 2 ? (f * 4) / 3 : 8 / 3 + ((f - 2) * 2) / 3);
}
/** inverso (continuo) di swingPos, per la posizione mostrata */
export function unswingPos(r: number) {
  const b = Math.floor(r / 4);
  const f = r - b * 4;
  return b * 4 + (f <= 8 / 3 ? (f * 3) / 4 : 2 + ((f - 8 / 3) * 3) / 2);
}

export function usePlayer(opts: PlayerOptions) {
  const o = useRef(opts);
  o.current = opts;
  const { built } = opts;

  const playRequest = useRef(0);
  const cued = useRef(new Set<number>());
  const cueNotes = useMemo(() => built.notes.filter((n) =>
    n.hand === "L" && !n.voice && !n.grace && !n.tied &&
    (n.start - built.measureStarts[n.measure]) % 8 === 0
  ), [built]);
  const cueNotesRef = useRef(cueNotes);
  cueNotesRef.current = cueNotes;

  const posRef = useRef(0);
  const anchorCtx = useRef(0);
  const anchorPos = useRef(0);
  const scheduledUpTo = useRef(0);
  const raf = useRef<number | null>(null);
  const waiting = useRef(false);
  const nextTarget = useRef(Infinity);
  const pressed = useRef<Set<number>>(new Set());
  const activeKey = useRef("");
  const measureRef = useRef(-1);
  const targetsRef = useRef<number[]>([]);

  const [playing, setPlaying] = useState(false);
  const [targets, setTargets] = useState<number[]>([]);
  const [waitPos, setWaitPos] = useState<number | null>(null);
  const targetKey = useRef("");
  const [active, setActive] = useState<ScoreNote[]>([]);
  const [ghosts, setGhosts] = useState<{ midi: number; tone: GhostTone }[]>([]);
  const ghostKey = useRef("");
  const [measure, setMeasure] = useState(0);
  const [userKeys, setUserKeys] = useState<Map<number, KeyState>>(new Map());

  const sps = () => (o.current.tempo / 60) * 4; // sedicesimi al secondo

  const bounds = useCallback((): [number, number] => {
    const { loop, built } = o.current;
    if (loop) return [built.measureStarts[loop[0]], built.measureStarts[loop[1] + 1]];
    return [0, built.length];
  }, []);

  /** onset delle note che deve suonare l'utente (modalità attesa) */
  const userOnsets = useMemo(() => {
    const s = new Set<number>();
    for (const n of built.notes) if (opts.practice[n.hand] && !n.grace && !n.tied) s.add(n.start);
    return [...s].sort((a, b) => a - b);
  }, [built, opts.practice]);
  const userOnsetsRef = useRef(userOnsets);
  userOnsetsRef.current = userOnsets;

  const computeNextTarget = useCallback(
    (from: number, inclusive: boolean) => {
      if (o.current.mode !== "wait") return Infinity;
      const [, end] = bounds();
      for (const t of userOnsetsRef.current) {
        if ((inclusive ? t >= from : t > from) && t < end) return t;
      }
      return Infinity;
    },
    [bounds]
  );

  const requiredAt = useCallback((t: number) => {
    const req = new Set<number>();
    for (const n of o.current.built.notes) if (n.start === t && o.current.practice[n.hand] && !n.grace && !n.tied) req.add(n.midi);
    return req;
  }, []);

  const publishTargets = (arr: number[], at: number | null = null) => {
    const k = arr.join(",") + "@" + (arr.length ? at : "");
    if (k !== targetKey.current) {
      targetKey.current = k;
      targetsRef.current = arr;
      setTargets(arr);
      setWaitPos(arr.length ? at : null);
    }
  };

  const reanchor = (pos: number, at?: number) => {
    const c = getCtx();
    anchorPos.current = pos;
    anchorCtx.current = at ?? c.currentTime;
    scheduledUpTo.current = pos;
  };

  const updateVisual = (pos: number) => {
    const { built, mode, practice } = o.current;
    const act = built.notes.filter(
      (n) =>
        n.start <= pos + 1e-6 &&
        pos < n.start + n.dur - 0.05 &&
        (mode === "wait" ? !practice[n.hand] : true)
    );
    const key = act.map((n) => n.midi + n.hand + n.start).join("|");
    if (key !== activeKey.current) {
      activeKey.current = key;
      setActive(act);
    }
    const gh = built.ghosts
      .filter((n) => n.start <= pos + 1e-6 && pos < n.start + n.dur - 0.05)
      .map((n) => ({ midi: n.midi, tone: n.tone ?? "pink" }));
    const gk = gh.map((g) => g.midi + g.tone).join("|");
    if (gk !== ghostKey.current) {
      ghostKey.current = gk;
      setGhosts(gh);
    }
    const m = measureAt(built, pos);
    if (m !== measureRef.current) {
      measureRef.current = m;
      setMeasure(m);
    }
  };

  const finish = useCallback(() => {
    const { mode, practice, tempo, loop, onFinish } = o.current;
    onFinish?.({ mode, practice, tempo, full: !loop });
  }, []);

  const stopLoop = () => {
    if (raf.current != null) cancelAnimationFrame(raf.current);
    raf.current = null;
  };

  const tick = useCallback(() => {
    const c = getCtx();
    const now = c.currentTime;
    const rate = sps();
    const { mode, built, practice, metronome, repeat, loop } = o.current;
    const [start, end] = bounds();

    const sw = !!o.current.swing;
    const W = (p: number) => (sw ? swingPos(p) : p);
    const U = (r: number) => (sw ? unswingPos(r) : r);
    let pos = waiting.current ? posRef.current : U(W(anchorPos.current) + (now - anchorCtx.current) * rate);

    // modalità attesa: fermati sul prossimo gruppo di note dell'utente
    if (mode === "wait" && !waiting.current && pos >= nextTarget.current) {
      pos = nextTarget.current;
      waiting.current = true;
      // tieni solo le pressioni "in anticipo" valide
      const req = requiredAt(pos);
      for (const m of [...pressed.current]) if (!req.has(m)) pressed.current.delete(m);
      publishTargets([...req], pos);
      if ([...req].every((m) => pressed.current.has(m))) {
        satisfy(pos);
        pos = posRef.current;
      }
    }

    // fine parte / loop
    if (pos >= end) {
      if (repeat || loop) {
        if (mode === "wait") finish();
        cued.current.clear();
        stopNoteCues();
        reanchor(start, now + (o.current.accompanimentCues ? 0.6 : 0));
        nextTarget.current = computeNextTarget(start, true);
        pos = start;
      } else {
        posRef.current = end;
        updateVisual(end);
        stopLoop();
        setPlaying(false);
        publishTargets([]);
        finish();
        return;
      }
    }
    posRef.current = pos;

    // Anticipa il nome della prima nota di ogni gruppo di quattro crome.
    if (o.current.accompanimentCues) {
      for (const n of cueNotesRef.current) {
        if (n.start < Math.max(start, anchorPos.current) || n.start >= end || cued.current.has(n.start)) continue;
        if (mode === "wait" && n.start > nextTarget.current) continue;
        const at = anchorCtx.current + (W(n.start) - W(anchorPos.current)) / rate - 0.6;
        if (at <= now + LOOKAHEAD) {
          playNoteCue(n.midi, Math.max(now, at));
          cued.current.add(n.start);
        }
      }
    }

    // scheduling audio
    if (!waiting.current) {
      let horizon = U(W(pos) + LOOKAHEAD * rate);
      if (mode === "wait") horizon = Math.min(horizon, nextTarget.current);
      horizon = Math.min(horizon, end);
      const from = scheduledUpTo.current;
      if (horizon > from) {
        for (const n of built.notes) {
          if (n.start < from || n.start >= horizon) continue;
          const plays = mode === "wait" ? !practice[n.hand] : true;
          if (!plays) continue;
          if (n.grace) {
            // acciaccatura: un attimo prima della nota principale (anche con lo swing)
            const g = Math.min(0.07, 0.5 / rate);
            const at = anchorCtx.current + (W(n.graceOf ?? n.start) - W(anchorPos.current)) / rate - g * (n.graceN ?? 1);
            playNote(n.midi, Math.max(at, getCtx().currentTime), g * 0.9, n.hand === "L" ? 0.5 : 0.7);
            continue;
          }
          if (n.tied) continue; // continuazione di una nota legata: suona già la prima
          if (n.trem) {
            // tremolo: le note dell'accordo si alternano in biscrome
            const steps = Math.max(1, Math.round(n.dur / 0.5));
            const a = W(n.start);
            const st = (W(n.start + n.dur) - a) / steps;
            for (let k = n.trem.i; k < steps; k += n.trem.n) {
              const w = anchorCtx.current + (a + k * st - W(anchorPos.current)) / rate;
              playNote(n.midi, w, (st / rate) * 0.95, n.hand === "L" ? 0.5 : 0.7);
            }
            continue;
          }
          const when = anchorCtx.current + (W(n.start) - W(anchorPos.current)) / rate;
          playNote(n.midi, when, ((W(n.start + (n.hold ?? n.dur)) - W(n.start)) / rate) * 0.97, n.hand === "L" ? 0.62 : 0.85);
        }
        const pg = o.current.playGhosts;
        if (pg && Object.values(pg).some(Boolean)) {
          for (const n of built.ghosts) {
            if (n.start < from || n.start >= horizon || !pg[n.tone ?? "pink"]) continue;
            const when = anchorCtx.current + (W(n.start) - W(anchorPos.current)) / rate;
            playNote(n.midi, when, ((W(n.start + n.dur) - W(n.start)) / rate) * 0.97, 0.55);
          }
        }
        if (metronome || from < start) {
          for (const beat of metronomeEvents(built, from, horizon)) {
            if (!metronome && beat.pos >= start) break;
            const when = anchorCtx.current + (W(beat.pos) - W(anchorPos.current)) / rate;
            playClick(when, beat.strong);
          }
        }
        scheduledUpTo.current = horizon;
      }
    }

    updateVisual(Math.max(pos, 0));
    raf.current = requestAnimationFrame(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bounds, computeNextTarget, finish, requiredAt]);

  const satisfy = (t: number) => {
    waiting.current = false;
    pressed.current.clear();
    publishTargets([]);
    reanchor(t);
    posRef.current = t;
    nextTarget.current = computeNextTarget(t, false);
  };

  const play = useCallback(async () => {
    const request = ++playRequest.current;
    await resumeAudio();
    if (o.current.accompanimentCues) await preloadNoteCues();
    if (request !== playRequest.current) return;
    cued.current.clear();
    stopNoteCues();
    const [start, end] = bounds();
    let p = posRef.current;
    if (p < start || p >= end - 0.01) p = start;
    const c = getCtx();
    const lead = o.current.accompanimentCues ? 0.68 : 0.08;
    const countIn = o.current.countIn ? o.current.built.measureBeats[measureAt(o.current.built, p)] * 4 : 0;
    // con il count-in l'ancora è una battuta prima
    anchorPos.current = p - countIn;
    anchorCtx.current = c.currentTime + lead;
    scheduledUpTo.current = p - countIn;
    posRef.current = p;
    waiting.current = false;
    pressed.current.clear();
    nextTarget.current = computeNextTarget(p, true);
    setPlaying(true);
    stopLoop();
    raf.current = requestAnimationFrame(tick);
  }, [bounds, computeNextTarget, tick]);

  const pause = useCallback(() => {
    playRequest.current++;
    stopLoop();
    stopNoteCues();
    waiting.current = false;
    publishTargets([]);
    setPlaying(false);
    posRef.current = Math.max(posRef.current, 0);
  }, []);

  const seek = useCallback(
    (p: number) => {
      const [start, end] = bounds();
      const q = Math.max(start, Math.min(end - 0.001, p));
      playRequest.current++;
      stopNoteCues();
      cued.current.clear();
      posRef.current = q;
      waiting.current = false;
      publishTargets([]);
      pressed.current.clear();
      if (raf.current != null) {
        reanchor(q);
        nextTarget.current = computeNextTarget(q, true);
      }
      updateVisual(q);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bounds, computeNextTarget]
  );

  // cambio tempo durante la riproduzione: ri-ancora
  const lastTempo = useRef(opts.tempo);
  useEffect(() => {
    if (lastTempo.current !== opts.tempo && raf.current != null && !waiting.current) {
      reanchor(posRef.current);
    }
    lastTempo.current = opts.tempo;
  }, [opts.tempo]);

  // cambio parte / modalità / mani / loop: ferma e riparti dall'inizio
  useEffect(() => {
    pause();
    const [start] = bounds();
    posRef.current = start;
    updateVisual(start);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [built, opts.mode, opts.practice.R, opts.practice.L, opts.loop?.[0], opts.loop?.[1]]);

  useEffect(() => () => { playRequest.current++; stopLoop(); stopNoteCues(); }, []);

  const flashKey = (midi: number, st: KeyState, ms?: number) => {
    setUserKeys((prev) => {
      const nx = new Map(prev);
      nx.set(midi, st);
      return nx;
    });
    if (ms)
      setTimeout(() => {
        setUserKeys((prev) => {
          if (prev.get(midi) !== st) return prev;
          const nx = new Map(prev);
          nx.delete(midi);
          return nx;
        });
      }, ms);
  };

  /** Nota suonata dall'utente (click, tastiera del computer o MIDI) */
  const userPress = useCallback(
    (midi: number, velocity = 0.8) => {
      const c = getCtx();
      if (c.state !== "running") void c.resume();
      playNote(midi, c.currentTime, 0.7, velocity);
      const { mode } = o.current;
      if (mode === "wait" && raf.current != null) {
        if (waiting.current) {
          const req = requiredAt(posRef.current);
          if (req.has(midi)) {
            pressed.current.add(midi);
            flashKey(midi, "ok", 250);
            if ([...req].every((m) => pressed.current.has(m))) satisfy(posRef.current);
          } else {
            flashKey(midi, "bad", 350);
          }
        } else {
          // pressione leggermente in anticipo (entro una croma)
          const t = nextTarget.current;
          if (t - posRef.current <= 2 && requiredAt(t).has(midi)) {
            pressed.current.add(midi);
            flashKey(midi, "ok", 250);
          } else flashKey(midi, "down");
        }
      } else flashKey(midi, "down");
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [requiredAt]
  );

  const userRelease = useCallback((midi: number) => {
    setUserKeys((prev) => {
      const st = prev.get(midi);
      if (!st || st === "bad") return prev;
      const nx = new Map(prev);
      nx.delete(midi);
      return nx;
    });
  }, []);

  /** Spazio: suona le note attese (anche se manca poco al loro arrivo) */
  const pressTargets = useCallback(() => {
    if (o.current.mode !== "wait" || raf.current == null) return;
    const c = getCtx();
    let t: number;
    if (waiting.current) t = posRef.current;
    else if (nextTarget.current - posRef.current <= 2) t = nextTarget.current;
    else return;
    const notes = o.current.built.notes.filter((n) => n.start === t && o.current.practice[n.hand] && !n.grace && !n.tied);
    for (const n of notes) {
      playNote(n.midi, c.currentTime, (n.dur / sps()) * 0.97, n.hand === "L" ? 0.62 : 0.85);
      pressed.current.add(n.midi);
      flashKey(n.midi, "ok", 250);
    }
    if (waiting.current) satisfy(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    posRef,
    targetsRef,
    playing,
    targets,
    waitPos,
    active,
    ghosts,
    measure,
    userKeys,
    play,
    pause,
    seek,
    userPress,
    userRelease,
    pressTargets,
  };
}

export const handLabel = (h: Hand) => (h === "R" ? "Mano destra" : "Mano sinistra");
