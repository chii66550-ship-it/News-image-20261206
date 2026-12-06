// news-image-20261206 entry (Node 22, standard library only).
// The entry is the image entry.png beside this file: a newspaper front page
// summing up the world news of Sunday 6 December 2026. This program copies
// it to the output directory, unchanged, so both grader runs write the same bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
const bytes = statSync(source).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB gate limit`);
}
copyFileSync(source, target);
console.log(`copied entry.png (${statSync(target).size} bytes) to ${target}`);
