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
          "duration": 14
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E3+G3:4 F3+A3:4 G3+Bb3:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 1
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E3+G3:2 C4:2 Eb4:2 F#4:2 F4:2 Eb4:2 C4:2 Bb3:2",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 2
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E3+G3:4 F3+A3:4 G3+Bb3:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 3
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E3+G3:2 F#4:2 G4:2 Bb4:2 F4:2 Eb4:2 C4:2 A3:2",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 4
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "F3:2 r:2 A3+C4:4 Bb3+D4:4 C4+Eb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 5
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "A3+C4:2 C4:2 Eb4:2 F#4:2 F4:2 Eb4:2 C4:2 Bb3:2",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 6
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E3+G3:4 F3+A3:4 G3+Bb3:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 7
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E3+G3:2 F#4:2 G4:2 Bb4:2 F4:2 Eb4:2 C4:2 Eb4:2",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 8
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "G4:2 r:2 B3+D4:4 C4+E4:4 D4+F4:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 9
        },
        {
          "chords": [
            "F7"
          ],
          "rh": "A3+C4:2 G3:2 A3:2 C4:2 Eb4:4 Eb4:4",
          "lh": "F2:4 C3:4 F2:4 C3:4",
          "sourceNumber": 10
        },
        {
          "chords": [
            "C"
          ],
          "rh": "C4:4 E3+G3:4 F3+A3:4 G3+Bb3:4",
          "lh": "C2:4 G2:4 C2:4 G2:4",
          "sourceNumber": 11
        },
        {
          "chords": [
            "C"
          ],
          "rh": "E3+G3:4",
          "lh": "C2:4",
          "sourceNumber": 12,
          "duration": 4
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "B4:4 B3+D4:4 C4+E4:4 D4+F4:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 22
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "B4:4 B3+D4:4 C4+E4:4 D4+F4:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 22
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        },
        {
          "chords": [
            "G7"
          ],
          "rh": "B4:4 B3+D4:4 C4+E4:4 D4+F4:4",
          "lh": "G2:4 D3:4 G2:4 D3:4",
          "sourceNumber": 22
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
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
          ]
        }
      ]
    }
  ]
};
