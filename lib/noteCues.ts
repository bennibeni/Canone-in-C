import { getCtx } from "./audio";

const files: Record<number, string> = {
  0: "Dò", 2: "Rè", 4: "Mì", 5: "Fà", 7: "Sòl", 9: "Là", 11: "Sì",
};
const buffers = new Map<number, AudioBuffer>();
const sources = new Set<AudioBufferSourceNode>();
let loading: Promise<void> | null = null;

export function preloadNoteCues(): Promise<void> {
  if (!loading) {
    loading = Promise.all(Object.entries(files).map(async ([pc, name]) => {
      const response = await fetch(`/samples/note-cues/${encodeURIComponent(name)}.mp3`);
      if (!response.ok) throw new Error(`Impossibile caricare ${name}.mp3`);
      buffers.set(Number(pc), await getCtx().decodeAudioData(await response.arrayBuffer()));
    })).then(() => {}).catch((error) => { loading = null; throw error; });
  }
  return loading;
}

export function playNoteCue(midi: number, when: number) {
  const buffer = buffers.get(((midi % 12) + 12) % 12);
  if (!buffer) return;
  const context = getCtx();
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  sources.add(source);
  source.onended = () => { sources.delete(source); source.disconnect(); };
  source.start(Math.max(when, context.currentTime));
}

export function stopNoteCues() {
  for (const source of sources) { source.stop(); source.disconnect(); }
  sources.clear();
}
