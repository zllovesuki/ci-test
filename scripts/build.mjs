import { mkdir, writeFile } from "node:fs/promises";

const outDir = new URL("../dist/", import.meta.url);
const outFile = new URL("../dist/build-info.json", import.meta.url);

await mkdir(outDir, { recursive: true });

const payload = {
  builtAt: new Date().toISOString(),
  node: process.version,
  platform: process.platform,
  arch: process.arch,
  cwd: process.cwd()
};

await writeFile(outFile, `${JSON.stringify(payload, null, 2)}\n`, "utf8");

console.log(`Wrote ${new URL(outFile).pathname}`);
