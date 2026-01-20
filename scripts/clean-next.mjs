import fs from "node:fs";
import path from "node:path";

const targets = [".next"];

for (const t of targets) {
  const p = path.resolve(process.cwd(), t);
  try {
    fs.rmSync(p, { recursive: true, force: true });
    // eslint-disable-next-line no-console
    console.log(`[clean] removed ${t}`);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log(`[clean] skipped ${t}: ${e?.message || e}`);
  }
}

