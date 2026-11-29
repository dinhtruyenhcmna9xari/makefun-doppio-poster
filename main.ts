import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Doppio poster bounty (program/v1, Node 22, no network in the sandbox).
// The graded output is POST.json, which points at the public X post
// carrying the poster. The poster itself is drawn by poster.html:
// open it in a browser and use its Download PNG button to export
// the 1080x1080 poster, then post that image on X.
const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const src = join(here, "POST.json");
if (!existsSync(src)) {
  console.error("POST.json not found next to main.ts");
  process.exitCode = 1;
} else {
  copyFileSync(src, join(out, "POST.json"));
  console.log("Wrote POST.json to", join(out, "POST.json"));
}

// Deterministic: this program copies one file byte-for-byte, so two
// runs produce identical output.
