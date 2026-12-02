import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `If your steak needs sauce, you didn't cook a steak — you grilled an expensive plate for the sauce to sit on.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
