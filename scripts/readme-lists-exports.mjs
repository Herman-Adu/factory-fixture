import fs from "node:fs";
const readme = fs.readFileSync("README.md", "utf8");
const exports = [...fs.readFileSync("src/greet.ts", "utf8").matchAll(/^export function (\w+)/gm)].map((m) => m[1]);
const missing = exports.filter((n) => !readme.includes(n));
if (missing.length) { console.error(`README.md does not mention: ${missing.join(", ")}`); process.exit(1); }
