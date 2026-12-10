import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root));
const manifest = JSON.parse(read("package.json"));
assert.equal(manifest.name, "dsh-snowbreak-vow");
assert.equal(manifest.dsh.bundle.patch, "./cordis.patch.yml");
const crew = JSON.parse(read("assets/crew.json"));
assert.ok(Array.isArray(crew) && crew.length > 0);
assert.equal(new Set(crew.map(role => role.id)).size, crew.length);
for (const role of crew) assert.match(role.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const art = ["quota", ...crew.map(role => role.id)].map(id => "assets/" + id + ".png");
const expected = ["README.md", "assets/crew.json", "cordis.patch.yml", "lib/client.js",
  "lib/host.js", "lib/pricing-period.js", "package.json", ...art].sort();

const pack = JSON.parse(execFileSync(process.execPath, [
  process.env.npm_execpath, "pack", "--dry-run", "--ignore-scripts", "--json",
], { cwd: fileURLToPath(root), encoding: "utf8" }))[0];
assert.deepEqual(pack.files.map(file => file.path).sort(), expected);
const privateText = /(?:[A-Za-z]:[\\/](?:Users|AppData)[\\/]|\/(?:Users|home)\/[^ /]+\/|-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9]{30,}|npm_[A-Za-z0-9]{30,}|sk-[A-Za-z0-9_-]{30,})\b)/i;
for (const path of expected) {
  if (path.endsWith(".png")) continue;
  assert.ok(!privateText.test(read(path).toString("utf8")), "Private-looking text in " + path);
}
const supportedChunks = new Set(["IHDR", "PLTE", "IDAT", "IEND", "tRNS", "sRGB", "gAMA", "cHRM"]);
for (const path of art) {
  const png = read(path);
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  let offset = 8;
  let kind;
  while (offset + 12 <= png.length) {
    kind = png.toString("ascii", offset + 4, offset + 8);
    assert.ok(supportedChunks.has(kind), "Unexpected PNG chunk in " + path);
    offset += png.readUInt32BE(offset) + 12;
    if (kind === "IEND") break;
  }
  assert.equal(kind, "IEND");
  assert.equal(offset, png.length);
}
console.log(`Verified ${expected.length} package files and ${art.length} static PNG assets.`);
