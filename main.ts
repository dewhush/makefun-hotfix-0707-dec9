import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "fix(cart): 4pm deploy double-added items; de-dupe before Friday's 5pm bell";

if (line.length > 100) {
  throw new Error(`line is ${line.length} characters; max 100`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
console.log(line.length);
