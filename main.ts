import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Craft: one named home dish, one doable trick (cold rice + chicken fat),
// sizzle and crackle up front for appetite, warm joke last — home, not chef.
const text: string =
  "Mom's garlic fried rice: fry cold leftover rice in sizzling chicken fat until every grain crackles golden and the kitchen smells like a hug — leftovers, but make it flirt.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text);
process.stdout.write(text);
