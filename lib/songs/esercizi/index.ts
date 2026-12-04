import type { Song } from "../../score";
import { variazioniManoSinistra } from "./variazioni-mano-sinistra";
import { basso13568 } from "./basso-1-3-5-6-8";
import { cinqueStili } from "./cinque-stili";
import { minoreArmonica } from "./scala-minore-armonica";
import { turnarounds } from "./turnarounds";
import { straightSwung } from "./straight-8s-swung-8s";
import { standByMe } from "./stand-by-me";
import { theBlues } from "./the-blues";
import { pentatonica } from "./the-pentatonic-scale";
import { misolidio } from "./the-mixolydian-mode";
import { modalJazz } from "./modal-jazz";
import { turnarounds2 } from "./turnarounds-2";
import { estensioni } from "./extensions-alterations";
import { iiVI } from "./ii-v-i";
import { diminuiti } from "./diminished-sequence";
import { autumnEsercizi } from "./autumn-leaves-esercizi";
import { rootless } from "./rootless-voicing";
import { teoriaDiminuita } from "./diminished-theory";
import { tritono } from "./tritone-substitution";
import { blues2 } from "./the-blues-2";
import { rhythmChanges } from "./rhythm-changes";
import { modi2 } from "./modes-2";
import { upperStructures } from "./upper-structures";
import { blockChords } from "./block-chords";
import { stride1 } from "./stride-1";

/** sezione «Esercizi»: studi tecnici e pattern da applicare ai brani */
export const ESERCIZI: Song[] = [variazioniManoSinistra, basso13568, cinqueStili, minoreArmonica, turnarounds, straightSwung, standByMe, theBlues, pentatonica, misolidio, modalJazz, turnarounds2, estensioni, iiVI, diminuiti, autumnEsercizi, rootless, teoriaDiminuita, tritono, blues2, rhythmChanges, modi2, upperStructures, blockChords, stride1];
