import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is the GPS's final status message. It stops navigating,
// and in the same flat official voice it arranges the one arrival it
// can still guarantee: parking enforcement, coming to your location.
// The punchline turns on the device's own arrival language — they
// will arrive; you will not.
const line =
  "Destination unreachable. I have notified parking enforcement of your location. They will arrive. You will not.";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line, "utf8");
