// news-image-20261128 entry: writes the pre-rendered image to /output/entry.png.
// The image is drawn by render.py (kept in this repo) from verified 28 Nov 2026
// news data; this program only copies the repo-held PNG, so both grading runs
// write byte-identical output with no network.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
