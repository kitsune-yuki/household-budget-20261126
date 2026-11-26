// Entry program for the household budget site: copies app/ and screenshots/
// beside this file into the output directory and writes dossier.json with
// the kit's buildDossier. Node 22 standard library only, no network calls,
// deterministic output.
//
// It deliberately never removes the output directory itself. The grader
// runs this as an unprivileged user with the output directory's parent
// mounted read-only, so deleting the directory would fail with EACCES.
// Creating the directory if missing and copying into it is all it needs.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });

const shotsDir = join(outDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
const shotsSrc = join(repoRoot, "screenshots");
if (existsSync(shotsSrc)) cpSync(shotsSrc, shotsDir, { recursive: true });

// Same caps the scorer uses: only text_max_bytes shapes the dossier
// bytes; the rest refuse an entry the scorer would refuse anyway.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("wrote", join(outDir, "dossier.json"), dossier.length, "bytes");
