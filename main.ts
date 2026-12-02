import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "Where the GPS Finally Gives Up" — one line, spoken by the device itself
// at the moment it stops trying to place you.
const line = "Destination unreachable. It was reachable. Then you drove.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
