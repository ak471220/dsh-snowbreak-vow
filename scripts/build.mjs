import { mkdir, readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = async path => (await readFile(new URL(path, root), "utf8")).replace(/\r\n/g, "\n");
const [client, css, host, alerts, pricing] = await Promise.all([
  read("src/client.js"),
  read("src/theme.css"),
  read("src/host.js"),
  read("src/quota-alerts.js"), read("src/pricing-period.js"),
]);
await mkdir(new URL("lib/", root), { recursive: true });
const bundle = "window.__ModuleLoader__.load({ id: 'dsh-snowbreak-vow', factory(require) {\n" +
  "const module = { exports: {} };\nconst STYLE = " + JSON.stringify(css) + ";\n" +
  pricing.replace("export function pricingPeriod", "function pricingPeriod") + alerts + client + "\nreturn module.exports;\n}});\n";
await Promise.all([
  writeFile(new URL("lib/client.js", root), bundle),
  writeFile(new URL("lib/host.js", root), host),
  writeFile(new URL("lib/pricing-period.js", root), pricing),
]);
