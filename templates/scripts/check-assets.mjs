// usage (from the Remotion project root): node scripts/check-assets.mjs [videoName=bridge]
// Lists which Kenney .glb models named in src/videos/<name>/world.ts (KENNEY) are missing from public/bridge/kenney/.
// world.ts only warns in the browser console when a model is missing, so run this before the first still.
import fs from "node:fs";
import path from "node:path";
const name = process.argv[2] || "bridge";
const src = fs.readFileSync(path.resolve("src/videos", name, "world.ts"), "utf8");
const m = src.match(/const KENNEY = \[([\s\S]*?)\];/);
if (!m) { console.error("KENNEY list not found in world.ts"); process.exit(2); }
const names = [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
const dir = path.resolve("public/bridge/kenney");
const missing = names.filter((n) => !fs.existsSync(path.join(dir, `${n}.glb`)));
console.log(`${names.length - missing.length}/${names.length} Kenney models found in ${dir}`);
if (missing.length) {
  console.log("missing:", missing.join(", "));
  console.log("Get them (CC0) from https://kenney.nl/assets: Nature Kit (underscore names) and Fantasy Town Kit (hyphen names).");
  process.exit(1);
}
