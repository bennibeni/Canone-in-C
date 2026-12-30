import type { Song } from "../../score";
import { allMinorScales } from "./all-minor-scales";
import { allMajorScales } from "./all-major-scales";

export const SCALES: Song[] = [allMajorScales, allMinorScales];
