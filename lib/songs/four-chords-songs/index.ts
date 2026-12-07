import type { Song } from "../../score";
import { baseChord } from "./build";
import { noWomanNoCry4 } from "./no-woman-no-cry";
import { whenTheSaints } from "./when-the-saints";
import { ohSusanna } from "./oh-susanna";
import { amazingGrace } from "./amazing-grace";
import { jingleBells } from "./jingle-bells";
import { innoAllaGioia } from "./inno-alla-gioia";
import { twinkleTwinkle } from "./twinkle-twinkle";
import { fraMartino } from "./fra-martino";
import { clementine } from "./clementine";
import { auldLangSyne } from "./auld-lang-syne";
import { astroDelCiel } from "./astro-del-ciel";
import { ninnaNannaBrahms } from "./ninna-nanna-brahms";
import { happyBirthday } from "./happy-birthday";
import { michaelRow } from "./michael-row";
import { yankeeDoodle } from "./yankee-doodle";
import { blowinInTheWind } from "./blowin-in-the-wind";
import { letItBe4 } from "./let-it-be";
import { comeTogether4 } from "./come-together";

/** Tutti i brani sui giri di «4 Chords» (ordine del menu) */
export const CHORD_SONGS: Song[] = [twinkleTwinkle, fraMartino, yankeeDoodle, michaelRow, innoAllaGioia, jingleBells, whenTheSaints, ohSusanna, clementine, happyBirthday, auldLangSyne, ninnaNannaBrahms, astroDelCiel, amazingGrace, noWomanNoCry4, blowinInTheWind, letItBe4, comeTogether4];

/** quanti accordi diversi del giro suona il brano (Sol e Sol7 contano come uno) */
const used = (s: Song) => new Set(s.progression.map(baseChord)).size;
/** Sezioni del menu secondo gli accordi realmente usati: «4 Chords Songs», «3 Chords Songs», «2 Chords Songs» */
export const FOUR_CHORD_SONGS = CHORD_SONGS.filter((s) => used(s) >= 4);
export const THREE_CHORD_SONGS = CHORD_SONGS.filter((s) => used(s) === 3);
export const TWO_CHORD_SONGS = CHORD_SONGS.filter((s) => used(s) <= 2);
