import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const outputName = process.argv[2];
if (!["dist", "www"].includes(outputName)) {
  throw new Error("Output must be either dist or www.");
}

const root = process.cwd();
const output = resolve(root, outputName);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of ["index.html", "manifest.webmanifest", "sw.js", "icons"]) {
  await cp(resolve(root, file), resolve(output, file), { recursive: true });
}
