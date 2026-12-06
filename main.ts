import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last slice of pizza, speaking for itself: the box closed on it like
// a secret, the fridge light went out, and it worked out why it was spared.
const line =
  "They shut the lid like I was a secret and killed the fridge light — turns out I'm the slice they saved for the guest who never showed up.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
