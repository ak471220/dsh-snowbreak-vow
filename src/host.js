import { createReadStream, readFileSync, mkdirSync, writeFileSync, renameSync } from "node:fs";
import { createHash } from "node:crypto";
import { Readable } from "node:stream";
import { homedir } from "node:os";
import { join } from "node:path";

import { pricingPeriod } from "./pricing-period.js";

export const name = "snowbreak-vow";
const root = new URL("../assets/", import.meta.url);
const catalogFile = new URL("crew.json", root);
const catalog = JSON.parse(readFileSync(catalogFile, "utf8"));
const api = "/api/snowbreak-vow";
const headers = { "cache-control": "no-store" };
const sourceId = "deepseek-official";
const number = value => typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0;
function localDay(at = Date.now()) {
  const now = new Date(at);
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("-");
}

// Official off-peak prices per million tokens, in [uncached input, cache hit, output] order.
// https://api-docs.deepseek.com/quick_start/pricing/ (2026-12-10)
const rates = {
  flash: { CNY: [1, 0.02, 4], USD: [0.15, 0.003, 0.6] },
  pro: { CNY: [4.5, 0.15, 13.5], USD: [0.66, 0.022, 1.98] },
};
const modelRates = new Map([
  ...["deepseek-flash", "deepseek-v4-flash", "deepseek-v4-flash-vision-exp", "deepseek-v4.1-flash-1017"].map(id => [id, rates.flash]),
  ...["deepseek-v4-pro", "deepseek-v4-pro-0813"].map(id => [id, rates.pro]),
]);

export function meteredUsage(event, at = event?.time ?? Date.now()) {
  const data = event?.data;
  if (event?.type !== "assistant/message" || data?.message?.source?.provider !== sourceId) return null;
  const usage = data.usage ?? data.stream?.findLast(record => record.type === "chunk" && record.chunk?.type === "usage")?.chunk.usage;
  if (!usage) return null;
  const { inputTokens, outputTokens, cacheReadTokens = 0, cacheWriteTokens = 0 } = usage;
  const buckets = [inputTokens, cacheReadTokens, outputTokens, cacheWriteTokens];
  const valid = buckets.every(n => Number.isSafeInteger(n) && n >= 0);
  const sum = valid ? buckets.reduce((a,b) => a+b, 0) : 0;
  const tokens = Number.isSafeInteger(usage.totalTokens) && usage.totalTokens >= sum ? usage.totalTokens : sum;
  if (!tokens) return null;
  const prices = modelRates.get(String(data.message.source.model).toLowerCase());
  const period = pricingPeriod(at);
  if (!valid || tokens !== sum || cacheWriteTokens || !prices || !period) return { tokens };
  const cost = {};
  for (const [currency, [input, hit, output]] of Object.entries(prices)) {
    cost[currency] = (inputTokens * input + cacheReadTokens * hit + outputTokens * output) * (period.hot ? 2 : 1) / 1e6;
  }
  return { tokens, cost };
}

export function collectDeepSeekTokens(event) {
  return meteredUsage(event)?.tokens ?? 0;
}

export function dayTotals(saved, day) {
  const same = saved?.day === day;
  return {
    day, tokens: same ? number(saved.tokens) : 0,
    pricedTokens: same ? number(saved.pricedTokens) : 0,
    cost: { CNY: same ? number(saved.cost?.CNY) : 0, USD: same ? number(saved.cost?.USD) : 0 },
  };
}

// The API supplies decimal strings. Compare in decimal units even for sub-cent changes.
function balanceChange(before, after) {
  const places = Math.max(before.split(".")[1]?.length || 0, after.split(".")[1]?.length || 0);
  const units = text => {
    const [whole, fraction = ""] = text.split(".");
    return BigInt(whole + fraction.padEnd(places, "0"));
  };
  const delta = units(after) - units(before);
  if (!delta) return "";
  const digits = (delta < 0n ? -delta : delta).toString().padStart(places + 1, "0");
  return (delta < 0n ? "−" : "+") + (places ? digits.slice(0,-places) + "." + digits.slice(-places) : digits);
}

export function balanceTracker() {
  let lastKey;
  let previous = new Map();
  return (key, balances) => {
    const tag = createHash("sha256").update(key).digest("hex");
    if (tag !== lastKey) previous.clear();
    const rows = balances.map(row => {
      const before = previous.get(row.currency);
      const change = before === undefined ? "" : balanceChange(before, row.amount);
      return change ? { ...row, change } : row;
    });
    previous = new Map(balances.map(row => [row.currency, row.amount]));
    lastKey = tag;
    return rows;
  };
}
export async function fetchBalance(credentials, request = fetch, track = (_, balances) => balances) {
  try {
    const credential = await credentials.resolve("DEEPSEEK_API_KEY");
    if (typeof credential?.value !== "string" || !credential.value) return { status: "no-key" };
    const response = await request("https://api.deepseek.com/user/balance", {
      headers: { authorization: "Bearer " + credential.value },
      redirect: "error",
      signal: AbortSignal.timeout(9000),
    });
    if (response.status === 401 || response.status === 403) return { status: "auth" };
    if (!response.ok) return { status: "unavailable" };
    const data = await response.json();
    const balances = (Array.isArray(data.balance_infos) ? data.balance_infos : []).flatMap(line => {
      const amount = String(line?.total_balance ?? "");
      return ["CNY", "USD"].includes(line?.currency) && /^[-+]?\d+(?:\.\d+)?$/.test(amount)
        ? [{ currency: line.currency, amount }] : [];
    });
    return balances.length ? { status: "ready", balances: track(credential.value, balances), at: Date.now() } : { status: "unavailable" };
  } catch {
    return { status: "unavailable" };
  }
}
export function apply(ctx) {
  const local = join(process.env.DSH_HOME || join(homedir(), ".dsh"), "snowbreak-vow");
  const journal = join(local, "today.json");
  let totals;
  try { totals = JSON.parse(readFileSync(journal, "utf8")); }
  catch { totals = null; }
  ctx.on("session/event", (_session, event) => {
    const at = event?.time ?? Date.now();
    const day = localDay(at);
    if (day !== localDay()) return;
    const usage = meteredUsage(event, at);
    if (!usage) return;
    totals = dayTotals(totals, day);
    totals.tokens += usage.tokens;
    if (usage.cost) {
      totals.pricedTokens += usage.tokens;
      for (const currency of ["CNY", "USD"]) totals.cost[currency] += usage.cost[currency];
    }
    try {
      mkdirSync(local, { recursive: true });
      writeFileSync(journal + ".tmp", JSON.stringify(totals), { mode: 0o600 });
      renameSync(journal + ".tmp", journal);
    } catch {
      // This session's live counter is still available if the disk is read-only.
    }
  }, { global: true });

  ctx.inject(["connection", "credentials"], scope => scope.effect(() => {
    const { connection, credentials } = scope;
    const track = balanceTracker();
    let reading;
    let cached;
    let until = 0;
    let refreshedAt = 0;
    const balance = force => {
      const now = Date.now();
      if (!reading && (now >= until || (force && now - refreshedAt >= 8000))) {
        refreshedAt = now;
        reading = fetchBalance(credentials, fetch, track).then(result => {
          cached = result;
          until = Date.now() + (result.status === "ready" ? 45_000 : 8000);
          return result;
        }).finally(() => { reading = null; });
      }
      return reading ?? cached;
    };
    const register = (path, handler) => connection.fetch.register({
      path: api + "/" + path,
      methods: ["GET"],
      requestBody: "buffered",
      fetch: handler,
    });
    const routes = [
      register("crew", () => Response.json(catalog, { headers })),
      register("deepseek", async request => {
        const force = new URL(request.url).searchParams.get("refresh") === "1";
        const account = await balance(force);
        const day = dayTotals(totals, localDay());
        return Response.json({ ...account, today: day.tokens, estimated: day.cost, pricedTokens: day.pricedTokens }, { headers });
      }),
    ];
    for (const file of ["quota.png", ...catalog.map(role => role.id + ".png")]) {
      const image = new URL(file, root);
      routes.push(register("art/" + file, () => new Response(Readable.toWeb(createReadStream(image)), {
        headers: { "content-type": "image/png", "cache-control": "private, max-age=86400", "x-content-type-options": "nosniff" },
      })));
    }
    return () => routes.reverse().forEach(dispose => dispose());
  }, "snowbreak-vow: authenticated web routes"));
}