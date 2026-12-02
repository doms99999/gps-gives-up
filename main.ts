import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is the GPS's final status message: it admits the destination
// was reachable all along, and that the driver is why it no longer is.
const line = "Destination unreachable. It was reachable. Then you drove.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line, "utf8");
