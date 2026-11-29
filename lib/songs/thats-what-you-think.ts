// That's What You Think (Mike Stern). Ricostruito automaticamente da un file MIDI (thatswhatyouthink.mid: sax, tastiera,
// basso, batteria) con scripts/midi/midi_to_song.py. Il MIDI è in 12/8: qui è riscritto in 4/4 con le terzine (una semiminima
// = una semiminima puntata dell'originale). Destra = il sax (e il riff della tastiera dove il sax tace); sinistra = la linea
// del basso (un'ottava sopra nel tema). Accordi ricavati dal basso e dalla melodia, indicativi. Dita calcolate automaticamente.
import type { Song } from "../score";

export const thatsWhatYouThink: Song = {
  slug: "thats-what-you-think",
  title: "That's What You Think",
  composer: "Mike Stern",
  collection: "midi",
  credit: "Ricostruito da un file MIDI: melodia dal sax, sinistra dalla linea del basso; accordi indicativi; diteggiature ricavate automaticamente, da verificare",
  mode: "major",
  videoKey: "F",
  baseKey: "F",
  progression: ["F7", "Fm7", "Bb7", "C7", "Dø7", "Gm7", "C7", "F7"],
  progressionLabel: "il tema",
  fullTips: [
    "Tonalità: Fa, con il sapore del blues (Mib, Lab, Si naturale). Nell'originale il tempo è 12/8 veloce (semiminima puntata ≈ 110): qui è scritto in 4/4 con le terzine; comincia lento.",
    "Il MIDI contiene solo l'introduzione con il riff e il primo tema (16 battute).",
    "La sinistra non suona accordi ma la linea del basso, che si muove spesso per semitoni: è lei a dare l'armonia.",
  ],
  parts: [
    {
      id: 1,
      title: "Introduzione",
      subtitle: "Il riff",
      focus: "Battute 1–4",
      tempo: 72,
      firstMeasure: 1,
      tips: ["Il riff in Fa: Fa – Si – Do – Mib, cioè fondamentale, quinta diminuita (la «blue note»), quinta e settima. Lo suona prima la destra da sola; dalla battuta 3 entra il basso.", "Il brano è in 12/8: ogni movimento si divide in tre crome. Qui è scritto in 4/4 con le terzine (un movimento = una semiminima puntata dell'originale)."],
      measures: [
      { chords: ["F7"], rh: "F3:4 [B3 C4 Eb4]:4 [r:2 Eb4]:4 [B3:2 Eb4]:4", rf: "1 2 3 5 5 3 5", lh: "r:16" },
      { chords: ["F7"], rh: "F3:4 [B3 C4 Eb4]:4 [r:2 Eb4]:4 [B3:2 Eb4]:4", rf: "1 2 3 5 5 3 5", lh: "r:16" },
      { chords: ["F7"], rh: "F3:4 [B3 C4 Eb4]:4 [r:2 Eb4]:4 [B3:2 Eb4]:4", rf: "1 2 3 5 5 3 5", lh: "F2:4 [B2 C3 Eb3]:4 r:4 [B2:2 Eb3]:4", lf: "5 3 2 1 2 1" },
      { chords: ["F7"], rh: "F3:4 [B3 C4 Eb4]:4 [r Ab3 A3]:4 [C4 Eb4 F4]:4", rf: "1 2 3 5 1 2 1 2 3", lh: "F2:4 [B2 C3 Eb3]:4 r:8", lf: "5 3 2 1" },
      ],
    },
    {
      id: 2,
      title: "Tema",
      subtitle: "La melodia del sax",
      focus: "Battute 5–14",
      tempo: 72,
      firstMeasure: 5,
      tips: ["La melodia del sax (nel MIDI raddoppiata dalla tastiera). La sinistra suona la linea del basso, un'ottava sopra: sale per semitoni Fa – La – Sib – Si – Do – Reb – Re…, poi scende Sib – La – Lab – Sol – Solb – Fa – Mi.", "Gli accordi sono ricavati dal basso e dalle note della melodia: prendili come indicazione, non come sigla ufficiale."],
      measures: [
      { chords: ["Fm7", "F7/A"], rh: "[Ab4 Eb4 F4]:4 [r:2 F4]:4 [C5:2 Bb4]:4 [Ab4 F4 C4]:4", rf: "4 1 2 1 5 4 3 2 1", lh: "F2:8 A2:8", lf: "5 3" },
      { chords: ["Bb7", "B°7"], rh: "[Eb4:2 Eb4]:4 r:4 [r Ab3 A3]:4 [r C4 D4]:4", rf: "2 2 1 2 4 1", lh: "Bb2:8 B2:8", lf: "2 1" },
      { chords: ["C7", "Dbmaj7"], rh: "[F4 Ab4 D4]:4 [r Ab4 F4]:4 [C5 F5 Db5]:4 [A4 E4 Db4]:4", rf: "2 3 1 3 1 3 5 3 1 2 1", lh: "C3:8 Db3:8", lf: "5 4" },
      { chords: ["Dø7", "Fm"], rh: "[Eb4:2 C4]:4 [Ab4:2 F4]:4 [r:2 F4]:4 [Ab4:2 Bb4]:4", rf: "2 1 4 2 2 4 5", lh: "D3:4 [Eb3:2 F3]:4 r:8", lf: "3 2 1" },
      { chords: ["Bb7"], rh: "[r:2 Bb4]:4 [Ab4:2 Ab4]:4 [r:2 Bb3]:4 [Db4 Eb4 Gb4]:4", rf: "5 4 4 1 2 1 2", lh: "Bb2:4 [r:2 F3]:4 [Bb3:2 Bb3]:4 r:4", lf: "5 2 1 1" },
      { chords: ["Bb7", "Ab7"], rh: "[Ab4:2 A4]:4 [Gb4:2 Gb4]:4 r:4 [C5:2 Bb4]:4", rf: "3 4 2 2 5 4", lh: "[r:2 Bb2]:4 [A2:2 Ab2]:4 r:8", lf: "5 1 2" },
      { chords: ["Gm7", "Gb7"], rh: "[A4 F4 C4]:4 [Bb3 A3 F4]:4 [Ab3 Gb4 G3]:4 [G4 Gb3 Ab4]:4", rf: "3 2 1 2 1 5 1 5 1 4 1 4", lh: "G2:8 Gb2:8", lf: "1 2" },
      { chords: ["F", "Eø7"], rh: "A4:4 [Db4:2 C4]:4 [D5:2 Bb4]:4 D4:4", rf: "5 2 1 5 4 1", lh: "F2:4 [r:2 E2]:4 [r:2 G2]:4 r:4", lf: "3 4 2" },
      { chords: ["C7"], rh: "[r Ab4 F4]:4 [Bb4 Ab4 E4]:4 [Db4 Gb4 E4]:4 [Db4 Bb3 D4]:4", rf: "4 2 5 4 2 1 4 3 2 1 3", lh: "C3:8 [r:2 C3]:4 r:4", lf: "1 1" },
      { chords: ["C7"], rh: "Eb5:4 [Db5 C5 Bb4]:4 [Gb4 E4 C4]:4 [Bb3 Gb3 E3]:4", rf: "4 3 2 1 2 1 2 1 2 1", lh: "r:4 [C3:2 C3]:4 r:4 C3:4", lf: "1 1 1" },
      ],
    },
    {
      id: 3,
      title: "Ripresa del riff",
      subtitle: "Il riff con la sinistra",
      focus: "Battute 15–16",
      tempo: 72,
      firstMeasure: 15,
      tips: ["Torna il riff, con il basso che lo raddoppia un'ottava sotto. Il file MIDI finisce qui: contiene solo l'introduzione e il primo tema."],
      measures: [
      { chords: ["F7"], rh: "F3:4 [B3 C4 Eb4]:4 [r:2 Eb4]:4 [C4:2 Eb4]:4", rf: "1 3 4 5 5 3 5", lh: "F2:4 [B2 C3 Eb3]:4 r:4 [B2:2 Eb3]:4", lf: "5 3 2 1 2 1" },
      { chords: ["F7"], rh: "F3:4 [B3 C4 Eb4]:4 [r Ab3 A3]:4 [C4 Eb4 F4]:4", rf: "1 3 4 5 2 1 2 4 5", lh: "F2:4 [B2 C3 Eb3]:4 r:8", lf: "5 3 2 1" },
      ],
    },
  ],
};
