/**
 * Post-build fix for the static export.
 *
 * Next writes client-navigation payloads as nested folders, e.g.
 *   out/about/__next.about/__PAGE__.txt
 * but the browser requests them with the path flattened by dots:
 *   /about/__next.about.__PAGE__.txt
 * A plain static host (Hostinger) can't map one to the other, so each nested
 * payload is copied next to it under its flattened name.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
let copied = 0;

function filesUnder(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "_next") continue;
    const full = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const file of filesUnder(full)) {
        const flat = path.relative(dir, file).split(path.sep).join(".");
        fs.copyFileSync(file, path.join(dir, flat));
        copied++;
      }
    } else {
      walk(full);
    }
  }
}

if (!fs.existsSync(OUT)) {
  console.error("flatten-rsc: no out/ folder. Run `next build` first.");
  process.exit(1);
}
walk(OUT);
console.log(`flatten-rsc: wrote ${copied} navigation payloads`);
