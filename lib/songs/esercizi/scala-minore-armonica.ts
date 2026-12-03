// La scala minore armonica (La minore): scala, seconda aumentata, cadenza e una frase swing
// (l'ultima parte dall'esempio «Swing feel» fornito da Ben). Diteggiature proposte.
import type { Song } from "../../score";

export const minoreArmonica: Song = {
  slug: "scala-minore-armonica",
  title: "La scala minore armonica",
  composer: "Esercizio",
  credit: "Esercizi sulla scala minore armonica; la frase swing è dall'esempio «Swing feel»; diteggiature proposte",
  collection: "esercizi",
  mode: "minor",
  videoKey: "C",
  baseKey: "C",
  progression: ["Am", "Dm", "E7", "Am"],
  fullTips: [
    "La minore armonica è la minore naturale con il settimo grado alzato (in La minore: Sol♯). Così l'accordo di dominante diventa maggiore (Mi7) e spinge con forza verso la tonica.",
    "Tra il sesto e il settimo grado (Fa – Sol♯) c'è una seconda aumentata: è il suono malinconico, un po' «orientale», di melodie come «Summertime» e «Cry Me a River».",
    "Le parti vanno in ordine: la scala, il salto di seconda aumentata, la cadenza i – iv – V7 – i e una frase swing che usa tutto insieme.",
  ],
  parts: [
    {
      id: 1,
      title: "1 · La scala",
      subtitle: "La – Si – Do – Re – Mi – Fa – Sol♯ – La",
      focus: "Battute 1–3",
      tempo: 80,
      firstMeasure: 1,
      tips: ["È la scala minore naturale con il settimo grado alzato: Sol♯ invece di Sol. Tra Fa e Sol♯ c'è una seconda aumentata (tre semitoni), il salto che dà il colore «orientale».", "Diteggiatura come la scala di La minore: salendo il pollice passa sotto dopo il 3 (sul Re), scendendo il 3 passa sopra il pollice (sul Do).", "La sinistra tiene La–Mi: ascolta come suona il Sol♯ contro questo bordone."],
      measures: [
        { chords: ["Am"], rh: "A4:2 B4:2 C5:2 D5:2 E5:2 F5:2 G#5:2 A5:2", rf: "1 2 3 1 2 3 4 5", lh: "A2+E3:16", lf: "5/1" },
        { chords: ["Am"], rh: "A5:2 G#5:2 F5:2 E5:2 D5:2 C5:2 B4:2 A4:2", rf: "5 4 3 2 1 3 2 1", lh: "A2+E3:16", lf: "5/1" },
        { chords: ["Am"], rh: "A4:16", rf: "1", lh: "A2+E3:16", lf: "5/1" },
      ],
    },
    {
      id: 2,
      title: "2 · La seconda aumentata",
      subtitle: "Fa – Sol♯ in su e in giù",
      focus: "Battute 4–7",
      tempo: 80,
      firstMeasure: 4,
      tips: ["Il passaggio Fa → Sol♯ (dita 3 → 4) è il cuore della scala: suonalo legato, senza «saltare».", "La sinistra suona Mi7 (Mi – Sol♯ – Re): il Sol♯ è la sensibile che porta al La.", "È il colore delle melodie di «Summertime» e «Cry Me a River» sull'accordo di dominante."],
      measures: [
        { chords: ["E7"], rh: "E5:2 F5:2 G#5:2 A5:2 G#5:2 F5:2 E5:2 D5:2", rf: "2 3 4 5 4 3 2 1", lh: "E3+G#3+D4:16", lf: "5/3/1" },
        { chords: ["E7"], rh: "C5:2 D5:2 E5:2 F5:2 G#5:2 F5:2 E5:2 D5:2", rf: "1 2 3 4 5 4 3 2", lh: "E3+G#3+D4:16", lf: "5/3/1" },
        { chords: ["Am"], rh: "C5+E5:8 B4+D5:4 G#4+B4:4", rf: "2/4 1/3 1/2", lh: "A2+E3:8 E3+G#3+D4:8", lf: "5/1 5/3/1" },
        { chords: ["Am"], rh: "A4+C5+E5:16", rf: "1/2/4", lh: "A2+E3+A3:16", lf: "5/2/1" },
      ],
    },
    {
      id: 3,
      title: "3 · La cadenza i – iv – V7 – i",
      subtitle: "La minore, Re minore, Mi7, La minore",
      focus: "Battute 8–11",
      tempo: 60,
      firstMeasure: 8,
      tips: ["L'accordo di Mi7 esiste solo grazie al Sol♯ della minore armonica: nella minore naturale il quinto grado sarebbe Mi minore, molto meno «attratto» verso il La.", "Nella destra le voci si muovono il meno possibile: il La resta fermo fino al Mi7, dove scende al Sol♯ e poi risale."],
      measures: [
        { chords: ["Am"], rh: "A4+C5+E5:16", rf: "1/2/4", lh: "A2:16", lf: "5" },
        { chords: ["Dm"], rh: "A4+D5+F5:16", rf: "1/3/5", lh: "D3:16", lf: "5" },
        { chords: ["E7"], rh: "G#4+D5+E5:16", rf: "1/4/5", lh: "E2:16", lf: "5" },
        { chords: ["Am"], rh: "A4+C5+E5:16", rf: "1/2/4", lh: "A2:16", lf: "5" },
      ],
    },
    {
      id: 4,
      title: "4 · Frase swing",
      subtitle: "Dall'esempio «Swing feel»",
      focus: "Battute 12–15",
      tempo: 100,
      firstMeasure: 12,
      swing: true,
      tips: ["La melodia sale sull'accordo di La minore e tocca il Sol♯ (battuta 1), poi scende sulla scala con la seconda aumentata Sol♯ – Fa (battuta 3).", "Sinistra: accordi in posizione stretta con l'anticipo legato sull'ultima croma del secondo movimento, come nella quinta parte degli «Cinque stili».", "Le crome sono swing (lunga–corta): è attiva l'opzione «Swing»."],
      measures: [
        { chords: ["Am"], rh: "r:2 A4:4 C5:2 E5:2 A5:2 G#5:2 A5:2", rf: "1 2 3 5 4 5", lh: "r:2 A3+C4+E4:6 r:2 A3+C4+E4:6", lf: "5/3/1 5/3/1" },
        { chords: ["Dm"], rh: "F5:2 E5:2 D5:2 F5_:2 F5:6 C5:2", rf: "4 3 2 4 4 1", lh: "F3+A3+D4:6 F3+A3+D4:10", lf: "5/3/1 5/3/1" },
        { chords: ["E"], rh: "D5:2 E5:2 C5:2 G#4_:2 G#4:2 F4:2 E4:2 D4:2", rf: "3 4 2 1 1 3 2 1", lh: "E3+G#3+B3:6 E3+G#3+B3:10", lf: "5/3/1 5/3/1" },
        { chords: ["Am/E"], rh: "E4:2 A4_:2 A4:12", rf: "2 5 5", lh: "E3+A3+C4:6 E3+A3+C4:10", lf: "5/3/1 5/3/1" },
      ],
    },
  ],
};
