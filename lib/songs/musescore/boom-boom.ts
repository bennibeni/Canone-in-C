// Melodia dal lead sheet, basso fondamentale/quinta aggiunto.
import type { Song } from "../../score";

export const boomBoomMusescore: Song = {
  "slug": "boom-boom-musescore",
  "title": "Boom Boom",
  "composer": "John Lee Hooker",
  "collection": "musescore",
  "credit": "Melodia, testo e accordi dal lead sheet fornito. Accompagnamento di basso semplice aggiunto per lo studio, non presente nell’originale allegato.",
  "mode": "major",
  "videoKey": "C",
  "baseKey": "C",
  "beats": 4,
  "swing": false,
  "progression": [
    "C",
    "F7",
    "C",
    "G7",
    "F7",
    "C"
  ],
  "progressionLabel": "blues in Do",
  "links": [
    {
      "label": "Scarica il lead sheet originale (.mxl)",
      "url": "/scores/musescore/boom-boom-john-lee-hooker-lead-sheet-with-lyrics.mxl"
    }
  ],
  "fullTips": [
    "Diteggiature proposte per lo studio nella tonalità originale: 1 = pollice, 5 = mignolo. Alla sinistra usa 5 sulla fondamentale e 1 sulla quinta; le note legate mantengono lo stesso dito. Le indicazioni non provengono dal lead sheet.",
    "4/4, semiminima = 152, come nel file. La melodia originale resta alla destra.",
    "Basso aggiunto: Do2–Sol2 su Do/Do6, Fa2–Do3 su Fa7 e Sol2–Re3 su Sol7, alternati in semiminime. Il levare iniziale resta senza basso perché non ha un accordo indicato.",
    "Le tre strofe e le prime/seconde volte finali sono già sviluppate; i numeri rimangono quelli dello spartito.",
    "Il testo mostrato sopra la tastiera e nelle battute segue la strofa corrente. Sono conservate anche le misure incomplete 0, 12 e 13, senza aggiungere pause."
  ],
  "parts": [
    {
      "id": 1,
      "title": "Introduzione e levare",
      "subtitle": "Melodia originale e basso aggiunto",
      "focus": "Destra: canto; sinistra: fondamentale e quinta",
      "tempo": 152.0,
      "firstMeasure": 1,
      "pickup": true,
      "tips": [
        "Il basso alterna fondamentale e quinta in semiminime; l'armonia segue gli accordi dello spartito.",
        "Il testo segue la strofa della ripetizione corrente."
      ],
      "measures": [
        {
          "chords": [],
          "rh": "F#4:2 G4:2 Bb4:2 F4:2 Eb4:2 C4:2 Bb3:2",
          "lh": "r:12 r:2",
          "duration": 14,
          "lf": "",
          "rf": "2 3 5 3 2 1 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E3+G3:4 F3+A3:4 G3+Bb3:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 1,
          "lf": "5 1 5 1",
          "rf": "5 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E3+G3:2 C4:2 Eb4:2 F#4:2 F4:2 Eb4:2 C4:2 Bb3:2",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 2,
          "lf": "5 1 5 1",
          "rf": "1/3 2 3 5 4 3 1 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E3+G3:4 F3+A3:4 G3+Bb3:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 3,
          "lf": "5 1 5 1",
          "rf": "5 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E3+G3:2 F#4:2 G4:2 Bb4:2 F4:2 Eb4:2 C4:2 A3:2",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 4,
          "lf": "5 1 5 1",
          "rf": "1/3 2 3 5 3 2 1 3"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "F3:2 r:2 A3+C4:4 Bb3+D4:4 C4+Eb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 5,
          "lf": "5 1 5 1",
          "rf": "1 1/3 2/4 3/5"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "A3+C4:2 C4:2 Eb4:2 F#4:2 F4:2 Eb4:2 C4:2 Bb3:2",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 6,
          "lf": "5 1 5 1",
          "rf": "1/2 2 3 5 4 3 1 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E3+G3:4 F3+A3:4 G3+Bb3:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 7,
          "lf": "5 1 5 1",
          "rf": "5 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E3+G3:2 F#4:2 G4:2 Bb4:2 F4:2 Eb4:2 C4:2 Eb4:2",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 8,
          "lf": "5 1 5 1",
          "rf": "1/3 2 3 5 3 2 1 2"
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "G4:2 r:2 B3+D4:4 C4+E4:4 D4+F4:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 9,
          "lf": "5 1 5 1",
          "rf": "4 1/2 2/4 3/5"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "A3+C4:2 G3:2 A3:2 C4:2 Eb4:4 Eb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 10,
          "lf": "5 1 5 1",
          "rf": "1/2 1 2 3 5 5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E3+G3:4 F3+A3:4 G3+Bb3:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 11,
          "lf": "5 1 5 1",
          "rf": "4 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E3+G3:4",
          "lh": "C2:4",
          "sourceNumber": 12,
          "duration": 4,
          "lf": "5",
          "rf": "1/3"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "G4:4 A4:4 C5:4",
          "lh": "C2:4 G2:4 C2:4",
          "sourceNumber": 13,
          "duration": 12,
          "lyrics": [
            "BOOM, BOOM, BOOM,"
          ],
          "lf": "5 1 5",
          "rf": "1 2 3"
        }
      ]
    },
    {
      "id": 2,
      "title": "Strofa 1",
      "subtitle": "Melodia originale e basso aggiunto",
      "focus": "Destra: canto; sinistra: fondamentale e quinta",
      "tempo": 152.0,
      "firstMeasure": 14,
      "tips": [
        "Il basso alterna fondamentale e quinta in semiminime; l'armonia segue gli accordi dello spartito.",
        "Il testo segue la strofa della ripetizione corrente."
      ],
      "measures": [
        {
          "chords": [
            "C"
          ],
          "rh": "Eb5:4 r:4 r:8",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 14,
          "lyrics": [
            "BOOM,"
          ],
          "lf": "5 1 5 1",
          "rf": "5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "r:2 C5:2 C5:2 A4:2 C5:2 A4:2 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 15,
          "lyrics": [
            "gonna shoot you right"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 1 3 1 3"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "G4:4 E4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 16,
          "lyrics": [
            "down;"
          ],
          "lf": "5 1 5 1",
          "rf": "1 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E4+G4:4 C5:2 A4:2 C5:4 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 17,
          "lyrics": [
            "Take you in my"
          ],
          "lf": "5 1 5 1",
          "rf": "1/2 3 1 3 3"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb5:4 Eb4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 18,
          "lyrics": [
            "arms,"
          ],
          "lf": "5 1 5 1",
          "rf": "5 1/2 2/4 3/5"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb4+G4:4 C5:2 A4:2 C5:4 Bb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 19,
          "lyrics": [
            "I'm in love with"
          ],
          "lf": "5 1 5 1",
          "rf": "1/3 5 3 5 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "G4:4 E4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 20,
          "lyrics": [
            "you."
          ],
          "lf": "5 1 5 1",
          "rf": "2 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E4+G4:4 G4:4 G4:2 G4:4 B4_:2",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 21,
          "lyrics": [
            "Love that is true,"
          ],
          "lf": "5 1 5 1",
          "rf": "1/3 3 3 3 5"
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "B4:4 B3+D4:4 C4+E4:4 D4+F4:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 22,
          "lf": "5 1 5 1",
          "rf": "5 1/2 2/4 3/5"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "A3+C4:4 C4:4 Eb4:4 F4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 23,
          "lyrics": [
            "BOOM, BOOM, BOOM,"
          ],
          "lf": "5 1 5 1",
          "rf": "1/2 2 3 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 24,
          "lyrics": [
            "BOOM."
          ],
          "lf": "5 1 5 1",
          "rf": "1 2/4 1/3 2/4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E4+G4:2 C5:2 C5:2 A4:2 C5:4 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 25,
          "lyrics": [
            "I like the way you"
          ],
          "lf": "5 1 5 1",
          "rf": "1/2 3 3 1 3 3"
        }
      ]
    },
    {
      "id": 3,
      "title": "Strofa 2",
      "subtitle": "Melodia originale e basso aggiunto",
      "focus": "Destra: canto; sinistra: fondamentale e quinta",
      "tempo": 152.0,
      "firstMeasure": 14,
      "tips": [
        "Il basso alterna fondamentale e quinta in semiminime; l'armonia segue gli accordi dello spartito.",
        "Il testo segue la strofa della ripetizione corrente."
      ],
      "measures": [
        {
          "chords": [
            "C"
          ],
          "rh": "Eb5:4 r:4 r:8",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 14,
          "lyrics": [
            "walk,"
          ],
          "lf": "5 1 5 1",
          "rf": "5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "r:2 C5:2 C5:2 A4:2 C5:2 A4:2 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 15,
          "lyrics": [
            "I like the way you"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 1 3 1 3"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "G4:4 E4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 16,
          "lyrics": [
            "talk."
          ],
          "lf": "5 1 5 1",
          "rf": "1 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E4+G4:4 C5:2 A4:2 C5:4 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 17,
          "lyrics": [
            "When you walk that"
          ],
          "lf": "5 1 5 1",
          "rf": "1/2 3 1 3 3"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb5:4 Eb4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 18,
          "lyrics": [
            "walk,"
          ],
          "lf": "5 1 5 1",
          "rf": "5 1/2 2/4 3/5"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb4+G4:4 C5:2 A4:2 C5:4 Bb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 19,
          "lyrics": [
            "And you talke that"
          ],
          "lf": "5 1 5 1",
          "rf": "1/3 5 3 5 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "G4:4 E4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 20,
          "lyrics": [
            "talk,"
          ],
          "lf": "5 1 5 1",
          "rf": "2 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E4+G4:4 G4:4 G4:2 G4:4 B4_:2",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 21,
          "lyrics": [
            "You knock me out,"
          ],
          "lf": "5 1 5 1",
          "rf": "1/3 3 3 3 5"
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "B4:4 B3+D4:4 C4+E4:4 D4+F4:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 22,
          "lf": "5 1 5 1",
          "rf": "5 1/2 2/4 3/5"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "A3+C4:4 C4:4 Eb4:4 F4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 23,
          "lyrics": [
            "Right off my"
          ],
          "lf": "5 1 5 1",
          "rf": "1/2 2 3 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 24,
          "lyrics": [
            "feet."
          ],
          "lf": "5 1 5 1",
          "rf": "1 2/4 1/3 2/4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E4+G4:2 C5:2 C5:2 A4:2 C5:4 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 25,
          "lyrics": [
            "I need you right"
          ],
          "lf": "5 1 5 1",
          "rf": "1/2 3 3 1 3 3"
        }
      ]
    },
    {
      "id": 4,
      "title": "Strofa 3",
      "subtitle": "Melodia originale e basso aggiunto",
      "focus": "Destra: canto; sinistra: fondamentale e quinta",
      "tempo": 152.0,
      "firstMeasure": 14,
      "tips": [
        "Il basso alterna fondamentale e quinta in semiminime; l'armonia segue gli accordi dello spartito.",
        "Il testo segue la strofa della ripetizione corrente."
      ],
      "measures": [
        {
          "chords": [
            "C"
          ],
          "rh": "Eb5:4 r:4 r:8",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 14,
          "lyrics": [
            "now,"
          ],
          "lf": "5 1 5 1",
          "rf": "5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "r:2 C5:2 C5:2 A4:2 C5:2 A4:2 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 15,
          "lyrics": [
            "I mean right"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 1 3 1 3"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "G4:4 E4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 16,
          "lyrics": [
            "now."
          ],
          "lf": "5 1 5 1",
          "rf": "1 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E4+G4:4 C5:2 A4:2 C5:4 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 17,
          "lyrics": [
            "I don't mean to"
          ],
          "lf": "5 1 5 1",
          "rf": "1/2 3 1 3 3"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb5:4 Eb4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 18,
          "lyrics": [
            "morrow,"
          ],
          "lf": "5 1 5 1",
          "rf": "5 1/2 2/4 3/5"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb4+G4:4 C5:2 A4:2 C5:4 Bb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 19,
          "lyrics": [
            "I mean right"
          ],
          "lf": "5 1 5 1",
          "rf": "1/3 5 3 5 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "G4:4 E4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 20,
          "lyrics": [
            "now."
          ],
          "lf": "5 1 5 1",
          "rf": "2 1/2 2/4 3/5"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E4+G4:4 G4:4 G4:2 G4:4 B4_:2",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 21,
          "lyrics": [
            "Come on, come on,"
          ],
          "lf": "5 1 5 1",
          "rf": "1/3 3 3 3 5"
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "B4:4 B3+D4:4 C4+E4:4 D4+F4:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 22,
          "lf": "5 1 5 1",
          "rf": "5 1/2 2/4 3/5"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "A3+C4:4 C4:4 Eb4:4 F4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 23,
          "lyrics": [
            "Come shake it up,"
          ],
          "lf": "5 1 5 1",
          "rf": "1/2 2 3 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E4+G4:4 F4+A4:4 G4+Bb4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 24,
          "lyrics": [
            "baby."
          ],
          "lf": "5 1 5 1",
          "rf": "1 2/4 3/5 1/2"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "r:4 Eb5:2 Eb5:2 Eb5:4 A4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 26,
          "lyrics": [
            "Come on, and"
          ],
          "lf": "5 1 5 1",
          "rf": "4 4 4 1"
        }
      ]
    },
    {
      "id": 5,
      "title": "Ritornello · prima volta",
      "subtitle": "Melodia originale e basso aggiunto",
      "focus": "Destra: canto; sinistra: fondamentale e quinta",
      "tempo": 152.0,
      "firstMeasure": 27,
      "tips": [
        "Il basso alterna fondamentale e quinta in semiminime; l'armonia segue gli accordi dello spartito.",
        "Il testo segue la strofa della ripetizione corrente."
      ],
      "measures": [
        {
          "chords": [
            "C6"
          ],
          "rh": "C5:4 Eb5:8 Eb5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 27,
          "lyrics": [
            "shake, (Shake it"
          ],
          "lf": "5 1 5 1",
          "rf": "2 4 4"
        },
        {
          "chords": [
            "C6"
          ],
          "rh": "Eb5:4 C5:4 C5:2 C5:2 A4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 28,
          "lyrics": [
            "baby) Shake it up,"
          ],
          "lf": "5 1 5 1",
          "rf": "4 2 2 2 1"
        },
        {
          "chords": [
            "C6"
          ],
          "rh": "C5:4 Eb5:8 Eb5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 29,
          "lyrics": [
            "baby, (Shake it"
          ],
          "lf": "5 1 5 1",
          "rf": "2 4 4"
        },
        {
          "chords": [
            "C6"
          ],
          "rh": "Eb5:4 C5:4 Eb5:4 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 30,
          "lyrics": [
            "baby) Come on, now,"
          ],
          "lf": "5 1 5 1",
          "rf": "4 2 4 2"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "F4:4 Eb5:8 Eb5:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 31,
          "lyrics": [
            "baby (Shake it"
          ],
          "lf": "5 1 5 1",
          "rf": "1 3 3"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb5:4 C5:4 Eb5:4 F5:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 32,
          "lyrics": [
            "baby) I don't mean"
          ],
          "lf": "5 1 5 1",
          "rf": "3 1 3 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E5:4 C5:2 A4:2 G4:4 E5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 33,
          "lyrics": [
            "maybe (Shake it,"
          ],
          "lf": "5 1 5 1",
          "rf": "3 1 3 1 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "Eb5:4 Eb5:2 Eb5_:2 Eb5:2 C5:2 Eb5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 34,
          "lyrics": [
            "baby) You're drivin' me"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 3 3 1 3"
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "D5:4 Eb5:8 Eb5:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 35,
          "lyrics": [
            "crazy, (Shake it"
          ],
          "lf": "5 1 5 1",
          "rf": "2 3 3"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb5:4 Eb5:2 Eb5_:2 Eb5:4 C5:2 Eb5_:2",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 36,
          "lyrics": [
            "baby) Come on, come on"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 3 3 1 3"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "Eb5:4 Eb5:8 Eb5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 37,
          "lyrics": [
            "(shake it"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 3"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "Eb5:4 Eb5:2 Eb5:6 A4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 38,
          "lyrics": [
            "baby) Come on and"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 3 1"
        }
      ]
    },
    {
      "id": 6,
      "title": "Ritornello · seconda volta",
      "subtitle": "Melodia originale e basso aggiunto",
      "focus": "Destra: canto; sinistra: fondamentale e quinta",
      "tempo": 152.0,
      "firstMeasure": 27,
      "tips": [
        "Il basso alterna fondamentale e quinta in semiminime; l'armonia segue gli accordi dello spartito.",
        "Il testo segue la strofa della ripetizione corrente."
      ],
      "measures": [
        {
          "chords": [
            "C6"
          ],
          "rh": "C5:4 Eb5:8 Eb5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 27,
          "lyrics": [
            "shake, (Shake it"
          ],
          "lf": "5 1 5 1",
          "rf": "2 4 4"
        },
        {
          "chords": [
            "C6"
          ],
          "rh": "Eb5:4 C5:4 C5:2 C5:2 A4:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 28,
          "lyrics": [
            "baby) Shake it up,"
          ],
          "lf": "5 1 5 1",
          "rf": "4 2 2 2 1"
        },
        {
          "chords": [
            "C6"
          ],
          "rh": "C5:4 Eb5:8 Eb5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 29,
          "lyrics": [
            "baby, (Shake it"
          ],
          "lf": "5 1 5 1",
          "rf": "2 4 4"
        },
        {
          "chords": [
            "C6"
          ],
          "rh": "Eb5:4 C5:4 Eb5:4 C5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 30,
          "lyrics": [
            "baby) Come on, now,"
          ],
          "lf": "5 1 5 1",
          "rf": "4 2 4 2"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "F4:4 Eb5:8 Eb5:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 31,
          "lyrics": [
            "baby (Shake it"
          ],
          "lf": "5 1 5 1",
          "rf": "1 3 3"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb5:4 C5:4 Eb5:4 F5:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 32,
          "lyrics": [
            "baby) I don't mean"
          ],
          "lf": "5 1 5 1",
          "rf": "3 1 3 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E5:4 C5:2 A4:2 G4:4 E5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 33,
          "lyrics": [
            "maybe (Shake it,"
          ],
          "lf": "5 1 5 1",
          "rf": "3 1 3 1 4"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "Eb5:4 Eb5:2 Eb5_:2 Eb5:2 C5:2 Eb5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 34,
          "lyrics": [
            "Come on, come"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 3 3 1 3"
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "D5:4 Eb5:8 Eb5:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 35,
          "lyrics": [
            "on,"
          ],
          "lf": "5 1 5 1",
          "rf": "2 3 3"
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "Eb5:4 Eb5:2 Eb5_:2 Eb5:4 C5:2 Eb5:2",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 36,
          "lyrics": [
            "All right, all right"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 3 3 1 3"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "Eb5:4 Eb5:8 Eb5:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 39,
          "lyrics": [
            "(Shake it,"
          ],
          "lf": "5 1 5 1",
          "rf": "3 3 3"
        },
        {
          "chords": [
            "C"
          ],
          "rh": "Eb5:4 C5:4 r:8",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 40,
          "lyrics": [
            "baby)"
          ],
          "lf": "5 1 5 1",
          "rf": "3 1"
        }
      ]
    }
  ]
};
