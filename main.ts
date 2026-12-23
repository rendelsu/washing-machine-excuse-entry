import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "I kept the argyle sock because you cram wet jeans past my line, ignore my unbalanced-load beeps, and call it one quick wash — it's my overtime pay.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
