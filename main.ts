// ExcuseMe listing emitter: ships the one-line store copy to the grader.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const goldfishLine = join(here, "entry.txt");
const dropZone = "/output";

mkdirSync(dropZone, { recursive: true });
copyFileSync(goldfishLine, join(dropZone, "entry.txt"));
console.log("ExcuseMe listing delivered; goldfish remains undefeated.");
