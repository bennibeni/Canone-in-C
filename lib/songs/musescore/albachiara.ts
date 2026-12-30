// Importato dal MusicXML fornito; ritornelli definiti sviluppati.
import type { Song } from "../../score";

export const albachiaraMusescore: Song = {
  "slug": "albachiara-musescore",
  "title": "Albachiara",
  "composer": "Vasco Rossi",
  "collection": "musescore",
  "credit": "Note, pause, accordi e legature dal file MusicXML/MuseScore fornito; diteggiature proposte per entrambe le mani.",
  "mode": "major",
  "baseKey": "C",
  "videoKey": "C",
  "beats": 4,
  "swing": false,
  "progression": [
    "F",
    "C",
    "D7",
    "G",
    "G/B",
    "Am",
    "C/E",
    "Dm",
    "D"
  ],
  "progressionLabel": "gli accordi presenti nel file",
  "links": [
    {
      "label": "Scarica il file MuseScore originale (.mxl)",
      "url": "/scores/musescore/albachiara.mxl"
    }
  ],
  "fullTips": [
    "33 battute scritte in 4/4, senza alterazioni in armatura; il file indica Vasco Rossi come compositore.",
    "Ritornelli 9–12 e 18–21 sviluppati due volte. Percorso: 1–12, 9–12, 13–21, 18–21, 22–33; totale 41 battute eseguite.",
    "Alla battuta 13 c'è un ulteriore segno d'apertura senza chiusura corrispondente: non viene inventata una ripetizione per quel segno incompleto.",
    "Tempo principale: semiminima = 70. Alla battuta 4 il file indica croma = 65, cioè semiminima = 32,5; la parte dedicata conserva questo rallentamento. Nel brano completo il tempo del lettore resta uniforme e regolabile.",
    "Sono conservati anche gli accordi fuori dal movimento: nelle battute 26–29 le sigle seguono le posizioni temporali scritte nel MusicXML.",
    "Le diteggiature sono proposte per lo studio, aggiunte alla trascrizione: non sono presenti nel file originale, che rimane scaricabile e invariato.",
    "Nelle ottave usa 1–5 alla destra e 5–1 alla sinistra. Negli arpeggi ampi sposta mano e avambraccio, senza mantenere aperta tutta l'estensione fra la prima e l'ultima nota."
  ],
  "parts": [
    {
      "id": 1,
      "title": "Introduzione",
      "subtitle": "Battute 1–3 del file originale",
      "focus": "Note originali e accordi del file MusicXML",
      "tempo": 70,
      "firstMeasure": 1,
      "tips": [
        "Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
        "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."
      ],
      "measures": [
        {
          "sourceNumber": 1,
          "chords": [
            "F"
          ],
          "chordOffsets": [
            0
          ],
          "rh": "D5:4 C5:4 B4:4 A4:1 B4:1 C5:1 D5:1",
          "lh": "F2:2 F3:2 A3:2 C4:2 F3:2 A3:2 C4:2 A3:2",
          "rf": "4 3 2 1 2 3 4",
          "lf": "5 3 2 1 5 3 1 3"
        },
        {
          "sourceNumber": 2,
          "chords": [
            "C"
          ],
          "chordOffsets": [
            0
          ],
          "rh": "E5:16",
          "lh": "C3:2 E3:2 G3:2 C4:2 C3:2 E3:2 G3:2 C4:2",
          "rf": "5",
          "lf": "5 3 2 1 5 3 2 1"
        },
        {
          "sourceNumber": 3,
          "chords": [
            "D7"
          ],
          "chordOffsets": [
            0
          ],
          "rh": "F#4+A4:1 F#4+A4:1 F#4+A4:1 F#4+A4:1 G4+B4:1 G4+B4:1 G4+B4:1 G4+B4:1 A4+C5:1 A4+C5:1 A4+C5:1 A4+C5:1 B4+D5:1 B4+D5:1 B4+D5:1 B4+D5:1",
          "lh": "D2:2 D3:2 F#3:2 C4:2 D3:2 F#3:2 A3:2 B1:2",
          "rf": "2/4 2/4 2/4 2/4 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3",
          "lf": "5 3 2 1 5 3 1 5"
        }
      ]
    },
    {
      "id": 2,
      "title": "Battuta 4 · rallentamento",
      "subtitle": "Battute 4–4 del file originale",
      "focus": "Note originali e accordi del file MusicXML",
      "tempo": 32.5,
      "firstMeasure": 4,
      "tips": [
        "Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
        "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."
      ],
      "measures": [
        {
          "sourceNumber": 4,
          "chords": [
            "G"
          ],
          "chordOffsets": [
            0
          ],
          "rh": "G4+B4:1 G4+B4:1 G4+B4:1 G4+B4:1 A4+C5:1 A4+C5:1 A4+C5:1 A4+C5:1 B4+D5:1 B4+D5:1 B4+D5:1 B4+D5:1 C5+E5:1 C5+E5:1 C5+E5:1 C5+E5:1",
          "lh": "G2:2 G3:2 B3:2 D4:2 G3:2 B3:2 D4:2 G3:2",
          "rf": "1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3 1/3",
          "lf": "5 3 2 1 5 3 1 5"
        }
      ]
    },
    {
      "id": 3,
      "title": "Prima frase",
      "subtitle": "Battute 5–8 del file originale",
      "focus": "Note originali e accordi del file MusicXML",
      "tempo": 70,
      "firstMeasure": 5,
      "tips": [
        "Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
        "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."
      ],
      "measures": [
        {
          "sourceNumber": 5,
          "chords": [
            "C",
            "G/B"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "G4+E5:8 G4+D5:8",
          "lh": "C4:8 B3:8",
          "rf": "1/5 1/5",
          "lf": "1 2"
        },
        {
          "sourceNumber": 6,
          "chords": [
            "Am",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "E4+C5:8 D4+B4:4 Bb4:4",
          "lh": "A3:8 G3:4 F#3:4",
          "rf": "1/5 1/5 4",
          "lf": "3 4 5"
        },
        {
          "sourceNumber": 7,
          "chords": [
            "F",
            "C/E"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "C4+A4:8 C4+G4:8",
          "lh": "F3:8 E3:8",
          "rf": "1/5 1/5",
          "lf": "1 2"
        },
        {
          "sourceNumber": 8,
          "chords": [
            "Dm",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+F4:8 r:2 B3+D4:1 C4_+E4_:1 C4+E4:1 D4+F4:3",
          "lh": "D3:8 G2:8",
          "rf": "1/5 1/3 2/4 2/4 3/5",
          "lf": "1 5"
        }
      ]
    },
    {
      "id": 4,
      "title": "Prima sezione · ritornello sviluppato",
      "subtitle": "Battute 9–12 del file originale",
      "focus": "Note originali e accordi del file MusicXML",
      "tempo": 70,
      "firstMeasure": 9,
      "tips": [
        "Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
        "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."
      ],
      "measures": [
        {
          "sourceNumber": 9,
          "chords": [
            "C",
            "G/B"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "C4+E4+G4:4 C4+E4+G4:4 B3+D4+G4:4 B3+D4+G4:1 F4:3",
          "lh": "C3:8 B2:8",
          "rf": "1/3/5 1/3/5 1/2/5 1/2/5 4",
          "lf": "1 2"
        },
        {
          "sourceNumber": 10,
          "chords": [
            "Am",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+E4:4 A3+C4+E4:4 r:4 D4:1 E4:1 C4:2",
          "lh": "A2:8 G2:8",
          "rf": "1/3/5 1/3/5 3 4 2",
          "lf": "3 4"
        },
        {
          "sourceNumber": 11,
          "chords": [
            "F",
            "C/E"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+F4:3 C4+F4:1 C4+F4:1 G4:1 F4:2 G3+C4+E4:4 D4:1 E4:1 C4:2",
          "lh": "F2:8 C3:8",
          "rf": "1/2/5 2/5 2/5 5 4 1/3/5 4 5 3",
          "lf": "5 1"
        },
        {
          "sourceNumber": 12,
          "chords": [
            "D",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "r:2 A3:2 D4+F#4:2 A3:2 r:2 G4+B4:1 A4_+C5_:1 A4+C5:1 B4+D5:3",
          "lh": "D3:8 G2:8",
          "rf": "1 1/3 1 1/3 2/4 2/4 3/5",
          "lf": "1 5"
        },
        {
          "sourceNumber": 9,
          "chords": [
            "C",
            "G/B"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "C4+E4+G4:4 C4+E4+G4:4 B3+D4+G4:4 B3+D4+G4:1 F4:3",
          "lh": "C3:8 B2:8",
          "rf": "1/3/5 1/3/5 1/2/5 1/2/5 4",
          "lf": "1 2"
        },
        {
          "sourceNumber": 10,
          "chords": [
            "Am",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+E4:4 A3+C4+E4:4 r:4 D4:1 E4:1 C4:2",
          "lh": "A2:8 G2:8",
          "rf": "1/3/5 1/3/5 3 4 2",
          "lf": "3 4"
        },
        {
          "sourceNumber": 11,
          "chords": [
            "F",
            "C/E"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+F4:3 C4+F4:1 C4+F4:1 G4:1 F4:2 G3+C4+E4:4 D4:1 E4:1 C4:2",
          "lh": "F2:8 C3:8",
          "rf": "1/2/5 2/5 2/5 5 4 1/3/5 4 5 3",
          "lf": "5 1"
        },
        {
          "sourceNumber": 12,
          "chords": [
            "D",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "r:2 A3:2 D4+F#4:2 A3:2 r:2 G4+B4:1 A4_+C5_:1 A4+C5:1 B4+D5:3",
          "lh": "D3:8 G2:8",
          "rf": "1 1/3 1 1/3 2/4 2/4 3/5",
          "lf": "1 5"
        }
      ]
    },
    {
      "id": 5,
      "title": "Arpeggi e sviluppo",
      "subtitle": "Battute 13–17 del file originale",
      "focus": "Note originali e accordi del file MusicXML",
      "tempo": 70,
      "firstMeasure": 13,
      "tips": [
        "Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
        "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."
      ],
      "measures": [
        {
          "sourceNumber": 13,
          "chords": [
            "C",
            "G/B"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "E5:1 F5:1 E5:1 C5:1 r:4 r:4 E5:1 F5:1 E5:1 C5:1",
          "lh": "C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1 B1+B2:1 B1+B2:1 B1+B2:1 B1+B2:1 B1+B2:1 B1+B2:1 B1+B2:1 B1+B2:1",
          "rf": "3 4 3 1 3 4 3 1",
          "lf": "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1"
        },
        {
          "sourceNumber": 14,
          "chords": [
            "Am",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "E5:1 F5:1 E5:1 C5:1 r:4 r:4 E5:1 F5:1 E5:1 C5:1",
          "lh": "A1+A2:1 A1+A2:1 A1+A2:1 A1+A2:1 A1+A2:1 A1+A2:1 A1+A2:1 A1+A2:1 G1+G2:1 G1+G2:1 G1+G2:1 G1+G2:1 G1+G2:1 G1+G2:1 G1+G2:1 G1+G2:1",
          "rf": "3 4 3 1 3 4 3 1",
          "lf": "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1"
        },
        {
          "sourceNumber": 15,
          "chords": [
            "F",
            "C"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "E5:1 F5:1 E5:1 C5:1 r:4 r:8",
          "lh": "F1+F2:1 F1+F2:1 F1+F2:1 F1+F2:1 F1+F2:1 F1+F2:1 F1+F2:1 F1+F2:1 C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1 C2+C3:1",
          "rf": "3 4 3 1",
          "lf": "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1"
        },
        {
          "sourceNumber": 16,
          "chords": [
            "D",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "D5:1 D5:1 D5:1 D5:1 D5:1 C#5:1 C5:1 B4:1 r:1 G5:1 G5:1 G5:1 G5:1 F#5:1 F5:2",
          "lh": "D2+D3:1 D2+D3:1 D2+D3:1 D2+D3:1 D2+D3:1 C#2+C#3:1 C2+C3:1 B1+B2:1 r:1 G2+G3:1 G2+G3:1 G2+G3:1 G2+G3:1 F#2+F#3:1 F2+F3:2",
          "rf": "4 4 4 4 4 3 2 1 5 5 5 5 4 3",
          "lf": "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1"
        },
        {
          "sourceNumber": 17,
          "chords": [
            "D",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "D5:1 D5:1 D5:1 D5:1 D5:1 C#5:1 C5:1 B4:1 r:1 G5:1 G5:1 G5:1 G5:1 F#5:1 F5:2",
          "lh": "D2+D3:1 D2+D3:1 D2+D3:1 D2+D3:1 D2+D3:1 C#2+C#3:1 C2+C3:1 B1+B2:1 r:1 G2+G3:1 G2+G3:1 G2+G3:1 G2+G3:1 F#2+F#3:1 F2+F3:2",
          "rf": "4 4 4 4 4 3 2 1 5 5 5 5 4 3",
          "lf": "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1"
        }
      ]
    },
    {
      "id": 6,
      "title": "Seconda sezione · ritornello sviluppato",
      "subtitle": "Battute 18–21 del file originale",
      "focus": "Note originali e accordi del file MusicXML",
      "tempo": 70,
      "firstMeasure": 18,
      "tips": [
        "Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
        "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."
      ],
      "measures": [
        {
          "sourceNumber": 18,
          "chords": [
            "C",
            "G/B"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "C4+E4+G4:4 C4+E4+G4:4 B3+D4+G4:4 B3+D4+G4:1 F4:3",
          "lh": "C3:8 B2:8",
          "rf": "1/3/5 1/3/5 1/2/5 1/2/5 4",
          "lf": "1 2"
        },
        {
          "sourceNumber": 19,
          "chords": [
            "Am",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+E4:4 A3+C4+E4:4 r:4 D4:1 E4:1 C4:2",
          "lh": "A2:8 G2:8",
          "rf": "1/3/5 1/3/5 3 4 2",
          "lf": "3 4"
        },
        {
          "sourceNumber": 20,
          "chords": [
            "F",
            "C/E"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+F4:3 C4+F4:1 C4+F4:1 G4:1 F4:2 G3+C4+E4:4 D4:1 E4:1 C4:2",
          "lh": "F2:8 C3:8",
          "rf": "1/2/5 2/5 2/5 5 4 1/3/5 4 5 3",
          "lf": "5 1"
        },
        {
          "sourceNumber": 21,
          "chords": [
            "D",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "r:2 A3:2 D4+F#4:2 A3:2 r:2 G4+B4:1 A4_+C5_:1 A4+C5:1 B4+D5:3",
          "lh": "D3:8 G2:8",
          "rf": "1 1/3 1 1/3 2/4 2/4 3/5",
          "lf": "1 5"
        },
        {
          "sourceNumber": 18,
          "chords": [
            "C",
            "G/B"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "C4+E4+G4:4 C4+E4+G4:4 B3+D4+G4:4 B3+D4+G4:1 F4:3",
          "lh": "C3:8 B2:8",
          "rf": "1/3/5 1/3/5 1/2/5 1/2/5 4",
          "lf": "1 2"
        },
        {
          "sourceNumber": 19,
          "chords": [
            "Am",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+E4:4 A3+C4+E4:4 r:4 D4:1 E4:1 C4:2",
          "lh": "A2:8 G2:8",
          "rf": "1/3/5 1/3/5 3 4 2",
          "lf": "3 4"
        },
        {
          "sourceNumber": 20,
          "chords": [
            "F",
            "C/E"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+F4:3 C4+F4:1 C4+F4:1 G4:1 F4:2 G3+C4+E4:4 D4:1 E4:1 C4:2",
          "lh": "F2:8 C3:8",
          "rf": "1/2/5 2/5 2/5 5 4 1/3/5 4 5 3",
          "lf": "5 1"
        },
        {
          "sourceNumber": 21,
          "chords": [
            "D",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "r:2 A3:2 D4+F#4:2 A3:2 r:2 G4+B4:1 A4_+C5_:1 A4+C5:1 B4+D5:3",
          "lh": "D3:8 G2:8",
          "rf": "1 1/3 1 1/3 2/4 2/4 3/5",
          "lf": "1 5"
        }
      ]
    },
    {
      "id": 7,
      "title": "Raccordo",
      "subtitle": "Battute 22–25 del file originale",
      "focus": "Note originali e accordi del file MusicXML",
      "tempo": 70,
      "firstMeasure": 22,
      "tips": [
        "Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
        "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."
      ],
      "measures": [
        {
          "sourceNumber": 22,
          "chords": [
            "C",
            "G/B"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "C4+E4+G4:4 C4+E4+G4:4 B3+D4+G4:4 B3+D4+G4:1 F4:3",
          "lh": "C3:8 B2:8",
          "rf": "1/3/5 1/3/5 1/2/5 1/2/5 4",
          "lf": "1 2"
        },
        {
          "sourceNumber": 23,
          "chords": [
            "Am",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+E4:4 A3+C4+E4:4 r:4 D4:1 E4:1 C4:2",
          "lh": "A2:8 G2:8",
          "rf": "1/3/5 1/3/5 3 4 2",
          "lf": "3 4"
        },
        {
          "sourceNumber": 24,
          "chords": [
            "F"
          ],
          "chordOffsets": [
            0
          ],
          "rh": "A3+C4+F4:3 C4+F4:1 C4+F4:1 G4:1 F4:2 E5+E6:1 D5+D6:1 C5+C6:1 B4+B5:1 A4+A5:1 G4+G5:1 F4+F5:1 E4+E5:1",
          "lh": "F2:8 r:8",
          "rf": "1/2/5 2/5 2/5 5 4 1/5 1/5 1/5 1/5 1/5 1/5 1/5 1/5",
          "lf": "5"
        },
        {
          "sourceNumber": 25,
          "chords": [
            "F"
          ],
          "chordOffsets": [
            0
          ],
          "rh": "D4+D5:1 C4+C5:1 B3+B4:1 A3+A4:1 G3+G4:1 F3+F4:1 E3+E4:1 D3+D4:1 r:8",
          "lh": "r:8 C3+C4:1 B2+B3:1 A2+A3:1 G2+G3:1 F2+F3:1 E2+E3:1 D2+D3:1 C2+C3:1",
          "rf": "1/5 1/5 1/5 1/5 1/5 1/5 1/5 1/5",
          "lf": "5/1 5/1 5/1 5/1 5/1 5/1 5/1 5/1"
        }
      ]
    },
    {
      "id": 8,
      "title": "Accordi e pause",
      "subtitle": "Battute 26–29 del file originale",
      "focus": "Note originali e accordi del file MusicXML",
      "tempo": 70,
      "firstMeasure": 26,
      "tips": [
        "Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
        "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."
      ],
      "measures": [
        {
          "sourceNumber": 26,
          "chords": [
            "F",
            "G/B",
            "Am"
          ],
          "chordOffsets": [
            0,
            7,
            15
          ],
          "rh": "r:4 r:3 G3+B3+D4:1 r:4 r:3 A3+C4+E4:1",
          "lh": "r:4 r:3 G2:1 r:4 r:3 A2:1",
          "rf": "1/3/5 1/3/5",
          "lf": "3 2"
        },
        {
          "sourceNumber": 27,
          "chords": [
            "Am",
            "G",
            "F"
          ],
          "chordOffsets": [
            0,
            7,
            15
          ],
          "rh": "r:4 r:3 G3+C4+E4:1 r:4 r:3 F3+A3+C4:1",
          "lh": "r:4 r:3 C3:1 r:4 r:3 F2:1",
          "rf": "1/3/5 1/3/5",
          "lf": "1 5"
        },
        {
          "sourceNumber": 28,
          "chords": [
            "F",
            "C/E",
            "D"
          ],
          "chordOffsets": [
            0,
            7,
            15
          ],
          "rh": "r:4 r:3 G3+C4+E4:1 r:4 r:3 A3+D4+F#4:1",
          "lh": "r:4 r:3 C3:1 r:4 r:3 D3:1",
          "rf": "1/3/5 1/3/5",
          "lf": "2 1"
        },
        {
          "sourceNumber": 29,
          "chords": [
            "D",
            "G"
          ],
          "chordOffsets": [
            0,
            7
          ],
          "rh": "r:4 r:3 G3+B3+D4:1 r:8",
          "lh": "r:4 r:3 G2:1 r:8",
          "rf": "1/3/5",
          "lf": "5"
        }
      ]
    },
    {
      "id": 9,
      "title": "Conclusione",
      "subtitle": "Battute 30–33 del file originale",
      "focus": "Note originali e accordi del file MusicXML",
      "tempo": 70,
      "firstMeasure": 30,
      "tips": [
        "Studia prima una mano alla volta, poi uniscile. Le diteggiature sono proposte per lo studio nella tonalità originale.",
        "I numeri indicano le battute dello spartito originale; le ripetizioni definite sono già sviluppate."
      ],
      "measures": [
        {
          "sourceNumber": 30,
          "chords": [
            "C",
            "G/B"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "G3+C4+E4:8 G3+B3+D4:8",
          "lh": "C3:8 B2:8",
          "rf": "1/3/5 1/3/5",
          "lf": "1 2"
        },
        {
          "sourceNumber": 31,
          "chords": [
            "Am",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+C4+E4:8 G3+C4+E4:8",
          "lh": "A2:8 C3:8",
          "rf": "1/3/5 1/3/5",
          "lf": "3 1"
        },
        {
          "sourceNumber": 32,
          "chords": [
            "F",
            "C/E"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "F3+A3+C4:4 F3+A3+C4:4 G3+C4+E4:4 G3+C4+E4:4",
          "lh": "F2:8 C3:8",
          "rf": "1/3/5 1/3/5 1/3/5 1/3/5",
          "lf": "5 1"
        },
        {
          "sourceNumber": 33,
          "chords": [
            "D",
            "G"
          ],
          "chordOffsets": [
            0,
            8
          ],
          "rh": "A3+D4+F#4:4 A3+D4+F#4:4 G3+B3+D4:4 G3+B3+D4:4",
          "lh": "D3:8 G2:8",
          "rf": "1/3/5 1/3/5 1/3/5 1/3/5",
          "lf": "1 5"
        }
      ]
    }
  ]
};
