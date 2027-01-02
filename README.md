# Brani al pianoforte — app didattica

App Next.js (App Router, React 19, Tailwind 4) per imparare brani al pianoforte divisi in parti,
dagli arrangiamenti di @reeveswongpiano: **Canone** (Pachelbel, 4 parti) e **Autumn Leaves** (Kosma, 2 parti).
Senza video: Preludio in Do (Bach), Preludio in Mi minore (Chopin) e, dall'antologia «Pianoforte» di Franco Concina
(Nuova Carisch, con il permesso dell'editore; note e diteggiature dallo spartito): Cavalcata delle Valchirie, La primavera,
Aria sulla IV corda, Alleluja, Allegro (Mozart), Romanza (Beethoven), Foglie morte, What a Wonderful World, Misty, A Whiter Shade of Pale, The Addams Family, C'era una volta in America.
**Brani facili** (menu separato): i 23 brani di «Emozioni al Pianoforte» di Christian Salerno, con il permesso
dell'autore, in `lib/songs/salerno/` (`collection: "facili"`), con la registrazione dell'autore in `public/audio/salerno/`
(campo `audio`). Note e diteggiature sono lette dal PDF esportato da MuseScore con `scripts/salerno`.
I brani possono essere in 4/4 (default) o 3/4 (`beats: 3` nel brano, es. la Cavalcata).
I brani si scelgono dal menu verticale a sinistra; ogni brano ha il suo indirizzo (`/canone`, `/autumn-leaves`).

## Avvio

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build di produzione (pronta per Vercel)
```

## Funzioni

- **4 parti + brano completo** (32 battute), con suggerimenti specifici per ogni parte.
- **Note che scendono** sopra una tastiera, colorate per mano (verde = destra, blu = sinistra), con nomi delle note e accordi.
- **Ascolto**: tempo 30–120%, metronomo, battuta d'attacco, ripetizione.
- **Attesa (suono io)**: scegli quale mano suoni (sinistra, destra, entrambe); la musica si ferma sulle note di quella mano
  e riparte quando premi **Spazio** (o clicchi il tasto evidenziato). L'app accompagna con l'altra mano.
- **Spartito**: doppio pentagramma con armatura della tonalità scelta, diteggiature opzionali e note che si illuminano mentre suonano.
- **Loop**: clic su una battuta per ripeterla, Maiusc+clic per allargare il loop.
- **Percorso di studio** (Ascolta → Mano sinistra → Mano destra → Mani insieme) con progressi salvati nel browser.
- **Spazio**: in attesa suona le note richieste, altrimenti play/pausa.
- Nomi delle note in **Do Re Mi** o **C D E**, oppure numeri delle dita.
- **Tonalità**: tutte le 12 tonalità maggiori, con l'ortografia corretta delle alterazioni.
- **Suono**: pianoforte sintetizzato oppure campioni `.wav` in `public/samples/piano` (A0–C8, nomi `c4.wav`, `Cs4.wav`…).
  Vengono scaricati solo i campioni delle note della parte/tonalità corrente.

## Struttura

```
app/                 layout, pagina, stili globali
components/
  SongApp.tsx        interfaccia principale (generica per qualunque brano)
  SongMenu.tsx       menu verticale dei brani
  FallingNotes.tsx   canvas con le note che scendono
  Keyboard.tsx       tastiera SVG
  MeasureGrid.tsx    griglia delle battute (loop)
  SheetMusic.tsx     spartito su doppio pentagramma (VexFlow), note evidenziate in tempo reale
hooks/
  usePlayer.ts       trasporto, scheduling audio, modalità attesa
lib/
  score.ts           modello dei brani, lettura delle battute, trasposizione
  songs/             i brani (canone.ts, autumn-leaves.ts) e l'elenco index.ts
  videoSync.ts       sincronizzazione video ↔ spartito
  audio.ts           suono: sintetizzatore Web Audio o campioni (SAMPLE_EXT = "wav" | "mp3")
  audio-engine/      motore a campioni copiato da Keyboard (src/app/audio-engine)
  notes.ts           nomi delle note, geometria della tastiera
```

## Formato della trascrizione (`lib/score.ts`)

Ogni battuta ha due accordi, la mano destra e la sinistra:

```ts
{ chords: ["C", "G"], rh: "G5:2 E5:1 F5:1 ...", lh: "C3 G3 C4 G3 G2 D3 G3 D3" }
```

`NOTA:durata` con durata in sedicesimi (1 semicroma, 2 croma, 4 semiminima, 6 semiminima puntata, 8 minima).
Note simultanee con `+` (es. `G2+C4`). Nella sinistra la durata predefinita è la croma.
Gruppi irregolari (terzine…) tra parentesi quadre, con lo spazio totale in sedicesimi: `[A4 B4 C#5]:4` è una terzina
di crome in una semiminima, `[B4+E5 E5 G5]:8` una terzina di semiminime in una minima. Dentro il gruppo le note possono
avere un peso (`[A4:2 B4]:4` = semiminima + croma di terzina) e ci possono essere pause (`[r G4 G4]:4`).
Ogni battuta deve sommare 16: in console compare un avviso se non torna.

## Aggiungere un brano

1. Crea `lib/songs/<slug>.ts` con un oggetto `Song` (vedi `canone.ts` e `autumn-leaves.ts`): titolo, compositore,
   tonalità dei dati/video (`videoKey`), modo (`major`/`minor`), progressione, e le parti con le battute.
2. Battute: `{ chords: ["Dm"], rh: "r:4 G4:4 A4:4 B4:4", lh: "G2:2 D3:2 …", rf: "1 2 3", lf: "5 2 1 2 …" }`
   — `r:durata` è una pausa, `pickup: true` sulla parte se la prima battuta è un levare.
3. Video: metti i file in `public/videos` e aggiungi a ogni parte `videos: [{ label, src, beats }]`,
   dove `beats` è il secondo di ogni movimento (4 per battuta). Per i reel a note che scendono gli script in
   `scripts/video-transcribe` ricavano note, ritmo, diteggiatura e `beats`.
4. Aggiungi il brano a `SONGS` in `lib/songs/index.ts`: compare nel menu.

## Hey Jude · arrangiamento completo

Il brano è nella sezione **Dagli spartiti**, all'indirizzo `/hey-jude-completo`.
È un arrangiamento distinto da Hey Jude della sezione Da MIDI: 63 battute e levare, tempo 78 BPM.
La destra comprende melodia e accompagnamento su due voci, la sinistra il basso del pianoforte.
Le battute 28 e 49 sono realmente in 2/4, senza pause aggiunte. Per il finale seleziona il loop 60–63.
I dati sono in `lib/songs/hey-jude-completo.ts`.

`Measure.beats` permette un cambio di tempo per una singola battuta; `Measure.duration` indica la durata
in sedicesimi di un levare. Il tempo normale rimane `Song.beats`. I brani precedenti che non specificano
queste proprietà mantengono le stesse durate. Controlli: `npx tsc --noEmit` e
`node --test scripts/score/compatibility.test.cjs`. Impostando `SCORE_SOURCE` al percorso del modello
musicale sorgente si verifica anche la corrispondenza esatta di tutte le note esportate.

## Da Musescore — Money

La sezione **Da Musescore** contiene `Money` di Pink Floyd / Roger Waters, trascrizione pianistica
di Anthenius, indirizzo `/money-musescore`. Il file originale è conservato in
`public/scores/musescore/money-pink-floyd.mxl` e scaricabile dal brano.

148 battute divise in quattro parti: intro e tema (1–52, 7/4), sezione in 4/4 (53–121), ripresa
del tema (122–136, 7/4), finale (137–148, 4/4). La prima battuta dura due movimenti di pausa.
Tempo 120 BPM, Si minore; lo Swing indicato nel file è attivo inizialmente e disattivabile.
Sono conservate terzine, pause e legature, senza aggiungere sigle armoniche o diteggiature.
Le dinamiche espressive del file non sono codificate nel modello delle note dell'app.

Il titolo del campo MusicXML `work-title` è erroneamente «John Lennon - Imagine»; il titolo e
i crediti visualizzati nell'intestazione della partitura sono invece Money / Pink Floyd /
Roger Waters e hanno precedenza per questa importazione.

Per rigenerare questo brano:

```powershell
python scripts/musicxml/import_musescore.py public/scores/musescore/money-pink-floyd.mxl lib/songs/musescore/money.ts
```

Controlli: `node --test scripts/score/money.test.cjs` e `npx tsc --noEmit`. Il test confronta
gli intervalli sonori del MusicXML con quelli costruiti dal lettore, comprese le note legate.

## Da Musescore — Billie Jean

`/billie-jean-musescore`: Billie Jean di Michael Jackson, in Fa♯ minore, 4/4 e 117 BPM.
Il file originale `public/scores/musescore/billie-jean.mxl` contiene 106 battute e un D.S. al Coda.
La riproduzione completa segue 1–54 → 15–50 → 55–106, cioè 142 battute suonate, mantenendo i numeri
originali nella griglia. Le cinque parti di studio sono introduzione (1–14), tema (15–50), raccordo
(51–54), ripresa dal segno (15–50) e coda (55–106). Le prime due battute sono pause di entrambe le mani.
Le diteggiature sono proposte per entrambe le mani nella tonalità originale e conservate sulle legature.
Il riff principale della sinistra usa 1–4–2–1–2–4–5–4; il file `.mxl` rimane invariato.

Rigenerazione: `python scripts/musicxml/billie_jean.py public/scores/musescore/billie-jean.mxl lib/songs/musescore/billie-jean.ts`.
Il comando verifica che i marcatori di navigazione siano quelli attesi. Il confronto indipendente con
le note del file si esegue con `node --test scripts/score/billie-jean.test.cjs`.

## Da Musescore — Seven Nation Army

`/seven-nation-army-musescore`: Seven Nation Army dei White Stripes, arrangiamento pianistico di
Nikodem Lorenz. Mi minore, notazione 2/2 (alla breve), semiminima = 118 come nel file originale.
Le 69 battute scritte diventano 71 suonate: 1–2–1–3, 4–5–4–6, quindi 7–69. La griglia conserva i
numeri dello spartito e le due voci per ciascuna mano mantengono le note tenute e il riff separati.

Il modello usa `timeSignature` per mostrare il 2/2 senza modificare le durate in sedicesimi né il
tempo espresso in semiminime. `Measure.sourceNumber` conserva i numeri originali nelle riprese.
Il file è in `public/scores/musescore/seven-nation-army-arr-nikodem-lorenz.mxl`.

Rigenerazione: `python -B scripts/musicxml/seven_nation_army.py public/scores/musescore/seven-nation-army-arr-nikodem-lorenz.mxl lib/songs/musescore/seven-nation-army.ts`.
Verifica indipendente delle note: `node --test scripts/score/seven-nation-army.test.cjs`.

## Da Musescore — So What

`/so-what-musescore`: So What di Miles Davis, tema e trascrizione del solo, con 91 battute scritte
in 4/4. Re dorico, senza alterazioni fisse. Il file non indica il tempo: 120 BPM è una proposta di
studio modificabile. Swing e dinamiche espressive non sono applicati automaticamente.

Il percorso dei ritornelli, verificato con `music21.repeat.Expander`, è 1–9, 2–8, 10–91, poi una seconda
volta l'intero percorso: 196 battute eseguite. Le sei parti separano il tema (con prima/seconda volta),
le battute 26–58 e 59–91 dell'assolo, e le rispettive riprese. La numerazione rimane quella originale.

`Measure.chordOffsets` conserva i cambi di accordo non equidistanti: per esempio Em7 al sedicesimo 8
e Dm7 al 14, dopo N.C. all'inizio. Le sigle successive restano valide fino al cambio indicato nel file.
Il modo `dorian` mostra correttamente Re dorico nel selettore della tonalità, senza cambiare l'armatura.

File originale: `public/scores/musescore/so-what.mxl`.
Rigenerazione: `python -B scripts/musicxml/so_what.py public/scores/musescore/so-what.mxl lib/songs/musescore/so-what.ts`.
Verifica indipendente: `node --test scripts/score/so-what.test.cjs`.

## Da Musescore — Chameleon

`/chameleon-musescore`: Chameleon per tastiera, trascrizione di Alex Allen (2018); il file accredita
Herbie Hancock e Paul Jackson. 74 battute scritte in 4/4, Si♭ dorico (quattro bemolli).
Il tempo non è indicato: la base di studio proposta è 100 BPM, modificabile.

I ritornelli 27–34, 35–38, 57–58 e 59–62 si eseguono due volte: 92 battute suonate, in quattro parti.
Le annotazioni B/C, Solo, End Of Keyboard Solo e Drum+Bass Solo sono codificate nel file come
elementi harmony ma sono etichette di sezione; non vengono trasformate in accordi di Si o Do maggiore.
Le 57–58 contengono il basso con la destra in pausa, per improvvisare. Le 69–74 sono completamente
vuote di note: le pause si conservano, senza inventare un assolo di batteria o basso.

File originale: `public/scores/musescore/chameleon-herbie-hancock.mxl`.
Rigenerazione: `python -B scripts/musicxml/chameleon.py public/scores/musescore/chameleon-herbie-hancock.mxl lib/songs/musescore/chameleon.ts`.
Verifica indipendente: `node --test scripts/score/chameleon.test.cjs`.

## Da Musescore — Boom Boom, con basso aggiunto

`/boom-boom-musescore`: Boom Boom di John Lee Hooker, melodia e testo dal lead sheet, con basso
di studio aggiunto alla sinistra. Tempo del file: semiminima = 152, in 4/4.
Il basso alterna fondamentale e quinta in semiminime: C2–G2 su C/C6, F2–C3 su F7, G2–D3 su G7.
Segue l'accordo scritto, valido fino al successivo. Il levare senza accordo resta senza basso.

I 41 elementi scritti (levare 0 e battute 1–40) diventano 74 elementi con le ripetizioni:
0–25, 14–25, 14–24, 26–38, 27–36, 39–40. Le tre strofe usano il rispettivo testo del file.
I testi sono mostrati sopra la tastiera e nelle battute tramite `Measure.lyrics`.
Le durate incomplete 14, 4 e 12 sedicesimi delle misure 0, 12 e 13 sono conservate.
Il metronomo segue i movimenti effettivi dopo il levare, anziché una griglia assoluta a quarti.

File originale: `public/scores/musescore/boom-boom-john-lee-hooker-lead-sheet-with-lyrics.mxl`.
Rigenerazione: `python -B scripts/musicxml/boom_boom.py public/scores/musescore/boom-boom-john-lee-hooker-lead-sheet-with-lyrics.mxl lib/songs/musescore/boom-boom.ts`.
Test di melodia, basso, testo e ritmo: `node --test scripts/score/boom-boom.test.cjs`.

## Da Musescore — Albachiara

`/albachiara-musescore`: file di 33 battute in 4/4, attribuito a Vasco Rossi nella fonte.
Note, pause, accordi con rivolti e posizioni originali, e legature sono importati dalla fonte.
Le diteggiature di entrambe le mani sono proposte per lo studio nella tonalità originale;
sono complete anche negli accordi e restano coerenti sulle legature. Il file `.mxl` conserva la versione senza diteggiature.
I ritornelli chiusi 9–12 e 18–21 sono eseguiti due volte: 41 battute complessive.
Il segno di apertura alla 13 non ha una chiusura corrispondente e non genera un'altra ripresa.

La battuta 4 è una parte separata a semiminima = 32,5 (croma = 65 nel file);
le altre parti sono a 70 BPM. Il lettore del brano completo usa un unico tempo regolabile.
L'originale è conservato in `public/scores/musescore/albachiara.mxl` ed è scaricabile dalla pagina del brano.

Rigenerazione: `python -B scripts/musicxml/albachiara.py public/scores/musescore/albachiara.mxl lib/songs/musescore/albachiara.ts`.
Confronto indipendente di tutte le note con il MusicXML: `node --test scripts/score/albachiara.test.cjs`.

## Da Musescore — Neil Young

`/harvest-moon-musescore`: 137 battute in Re maggiore, 112 BPM, con terzine e tre acciaccature.
`/after-the-gold-rush-musescore`: 47 battute scritte, 67 eseguite (1–25, 5–24, 26–47),
90 BPM e finale dalla battuta originale 44 a 80 BPM. Il lettore completo usa il tempo medio delle parti.
Le note legate attraverso attacchi intermedi sono mantenute fino alla continuazione indicata nella fonte.
Entrambi conservano i file forniti in `public/scores/musescore`, scaricabili dalla pagina del brano.
Le diteggiature sono proposte per entrambe le mani; `Measure.rgf` e `lgf` indicano le dita
delle singole note di acciaccatura, in ordine, senza consumare le diteggiature delle note principali.

Rigenerazione con `scripts/musicxml/neil_young.py`: argomenti `harvest-moon` oppure
`after-the-gold-rush`, percorso del file sorgente e percorso TypeScript di destinazione.
Confronto indipendente di altezze, durate, legature, riprese e acciaccature:
`node --test scripts/score/neil-young.test.cjs`.

## Da Musescore — Georgia On My Mind (immagini)

`/georgia-on-my-mind-musescore`: arrangiamento di Diane M. McGahee, trascritto dalle
due pagine PNG fornite. 31 battute in Fa maggiore, swing a 80 BPM, quattro parti.
Le diteggiature sono proposte per entrambe le mani, incluse le sei acciaccature La♭–La.
Conservate le legature fra battute e il bicordo conclusivo Mi–Fa; l'indicazione d'ottava
sotto l'ultimo Fa del basso è resa come Fa1. Corona, arpeggio e ritardando restano espressivi manuali.
Le immagini sono scaricabili dalla pagina; la versione Standards mantiene la propria voce nel catalogo.

Rigenerazione: `python -B scripts/musicxml/georgia_images.py`.
Verifiche: `node --test scripts/score/georgia-images.test.cjs`.

## Da Musescore — All the Things You Are

`/all-the-things-you-are-musescore`: melodia del lead sheet fornito, 36 battute in La♭,
forma A1–A2–B–A3 e tempo originale 164 BPM. Conservate la terzina di semiminime alla 14
e le legature. Il D.C. finale si esegue con la ripetizione del lettore.
Accompagnamento aggiunto con accordi compatti di tre/quattro note sotto Do4,
un attacco per ogni cambio armonico; diteggiature proposte per entrambe le mani.
Quinta omessa nelle settime non alterate, conservata nei semidiminuiti e nel Do7♯5 alla 24.
L'originale senza accompagnamento è scaricabile dalla pagina del brano.

Rigenerazione: `python -B scripts/musicxml/all_the_things.py`.
Confronto indipendente della melodia e verifica di armonia e diteggiature:
`node --test scripts/score/all-the-things.test.cjs`.

## Da Musescore — Notturno op. 9 n. 2, facile

`/nocturne-op-9-no-2-easy-musescore`: arrangiamento fornito di Murilo Pedroza,
65 misure in Mi♭ maggiore, 3/4, Andante a 110 BPM. Levare iniziale di una semiminima.
Conservati accompagnamento, pause, legature e i due gruppi di acciaccature (battute 6 e 50).
Diteggiature proposte per entrambe le mani, incluse tutte le note piccole.
Il file originale è scaricabile dalla pagina; non vengono aggiunti accordi o parti alla fonte.

Rigenerazione: `python -B scripts/musicxml/nocturne_easy.py`.
Confronto indipendente con il MusicXML: `node --test scripts/score/nocturne-easy.test.cjs`.

## Da Musescore — Yesterday (Jazzy Yesterday)

`/yesterday-musescore`: due parti del file duo fornito, in Fa maggiore, 4/4 e 80 BPM
(metronomo stampato, successivo a un evento iniziale a 120). Levare di una croma.
29 misure scritte, 36 eseguite: 1–10, 4–10, 11–29. Il segno «2» alla 11 non ha una prima
volta delimitata: si segue la ripetizione esplicita, senza aggiungere salti.
Conservate note tenute fra le voci e legature che passano da una voce all'altra.
Gli unisoni simultanei diventano un unico tasto tenuto per la durata maggiore.
Diteggiature proposte per entrambe le mani; ritardando finale manuale. Fonte scaricabile dalla pagina.

Rigenerazione: `python -B scripts/musicxml/yesterday_duo.py`.
Verifica delle due parti contro il MusicXML: `node --test scripts/score/yesterday.test.cjs`.
L'audit indipendente supporta `--cross-voice-ties` per le legature fra voci diverse.

## Da Musescore — Bella ciao, versione lenta

`/bella-ciao-musescore`: arrangiamento fornito di Rafal Piwowarczuk, 41 battute
in Mi minore, 4/4 a 65 BPM. Conservati accompagnamento, pause, altezze sonore
MusicXML nei passaggi d'ottava e legature. Diteggiature proposte per entrambe le mani.
Le dinamiche e il ritardando dalla battuta 38 guidano l'esecuzione manuale.
Il file originale è scaricabile dalla pagina del brano.

Rigenerazione: `python -B scripts/musicxml/bella_ciao.py`.
Confronto indipendente delle note con il MusicXML: `node --test scripts/score/bella-ciao.test.cjs`.
