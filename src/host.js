import { createReadStream, readFileSync, mkdirSync, writeFileSync, renameSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import { createInterface } from "node:readline";
import zlib from "node:zlib";
import { promisify } from "node:util";
import { pipeline } from "node:stream/promises";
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
const accountSource = "deepseek-account";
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
  if (event?.type !== "assistant/message" || !["deepseek-official", accountSource].includes(data?.message?.source?.provider)) return null;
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
function addUsage(totals, usage) {
  totals.tokens += usage.tokens;
  if (usage.cost) {
    totals.pricedTokens += usage.tokens;
    for (const currency of ["CNY", "USD"]) totals.cost[currency] += usage.cost[currency];
  }
}

// DSH appends independent Zstandard frames. Electron's Node 24 decoder can
// reject a valid second frame if fed the entire concatenation as one stream.
// Embedded runtimes without Zstandard can still serve live readings and artwork.
const decodeFrame = zlib.zstdDecompress && promisify(zlib.zstdDecompress);
function frameEnd(bytes, start) {
  if (bytes.length - start < 5) return 0;
  if (bytes.readUInt32LE(start) !== 0xfd2fb528) throw Error("Invalid session frame");
  const descriptor = bytes[start + 4];
  if (descriptor & 0x18) throw Error("Invalid session frame header");
  const singleSegment = Boolean(descriptor & 0x20);
  const dictionaryBytes = [0, 1, 2, 4][descriptor & 3];
  const sizeBytes = [Number(singleSegment), 2, 4, 8][descriptor >>> 6];
  let pos = start + 5 + Number(!singleSegment) + dictionaryBytes + sizeBytes;
  while (pos + 3 <= bytes.length) {
    const block = bytes.readUIntLE(pos, 3);
    const type = (block >>> 1) & 3;
    if (type === 3) throw Error("Invalid session block");
    pos += 3 + (type === 1 ? 1 : block >>> 3);
    if (block & 1) {
      const end = pos + (descriptor & 4 ? 4 : 0);
      return end <= bytes.length ? end : 0;
    }
  }
  return 0;
}

async function* sessionText(chunks) {
  let bytes = Buffer.alloc(0), used = 0;
  for await (const chunk of chunks) {
    if (used + chunk.length > bytes.length) {
      const larger = Buffer.allocUnsafe(Math.max(bytes.length * 2, used + chunk.length));
      bytes.copy(larger, 0, 0, used);
      bytes = larger;
    }
    chunk.copy(bytes, used);
    used += chunk.length;
    const content = bytes.subarray(0, used);
    let start = 0;
    while (start < used) {
      const end = frameEnd(content, start);
      if (!end) break;
      yield await decodeFrame(content.subarray(start, end));
      start = end;
    }
    if (start) used = bytes.copy(bytes, 0, start, used);
  }
  if (used) throw Error("Incomplete session frame");
}

// Account-login turns have never been included in the API-key journal. Keep
// their history separate so upgrading cannot count old API-key entries twice.
function accountHistory(home) {
  let current;
  function forDay(day) {
    if (current?.day !== day) current = { day, totals: dayTotals(null, day), ids: new Set() };
    return current;
  }
  function record(state, sessionId, event) {
    if (event?.type !== "assistant/message" || event.data?.message?.source?.provider !== accountSource ||
        localDay(event.time) !== state.day) return;
    const id = event.data.message.id || (sessionId && Number.isInteger(event.seq) && sessionId + "/" + event.seq);
    const usage = meteredUsage(event);
    if (!id || !usage || state.ids.has(id)) return;
    state.ids.add(id);
    addUsage(state.totals, usage);
  }
  async function walk(dir, state, depth = 0) {
    let entries;
    try { entries = await readdir(dir, { withFileTypes: true }); }
    catch (err) { if (err.code === "ENOENT") return; throw err; }
    for (const entry of entries) {
      const path = join(dir, entry.name);
      if (entry.isDirectory() && depth < 2) await walk(path, state, depth + 1);
      if (!entry.isFile() || entry.name !== "session.v4.jsonl.zstd") continue;
      if (localDay((await stat(path)).mtimeMs) < state.day) continue;
      if (!decodeFrame) {
        state.unsupported = true;
        continue;
      }
      let sessionId;
      await pipeline(createReadStream(path), sessionText, async stream => {
        const lines = createInterface({ input: Readable.from(stream), crlfDelay: Infinity });
        for await (const line of lines) {
          if (!sessionId) sessionId = JSON.parse(line).id;
          else if (line.startsWith('{"type":"assistant/message"')) {
            // Skip older records in a long-running session before parsing message content.
            const time = /^\{"type":"assistant\/message","seq":\d+,"time":(\d+),/.exec(line);
            if (!time || localDay(Number(time[1])) === state.day) record(state, sessionId, JSON.parse(line));
          }
        }
      }).catch(() => { state.retryAfter = Date.now() + 60000; });
    }
  }
  return {
    observe(session, event) { record(forDay(localDay()), session?.id ?? session?.header?.id, event); },
    async read(day) {
      const state = forDay(day);
      if (!state.scan || (state.retryAfter && Date.now() >= state.retryAfter)) {
        state.retryAfter = 0;
        state.scan = walk(join(home, "sessions"), state).catch(() => { state.retryAfter = Date.now() + 60000; });
      }
      await state.scan;
      return { totals: state.totals, partial: !!(state.retryAfter || state.unsupported) };
    },
  };
}
export function apply(ctx) {
  const home = process.env.DSH_HOME || join(homedir(), ".dsh");
  const history = accountHistory(home);
  const local = join(home, "snowbreak-vow");
  const journal = join(local, "today.json");
  let totals;
  try { totals = JSON.parse(readFileSync(journal, "utf8")); }
  catch { totals = null; }
  ctx.on("session/event", (session, event) => {
    if (event?.data?.message?.source?.provider === accountSource) { history.observe(session, event); return; }
    const at = event?.time ?? Date.now();
    const day = localDay(at);
    if (day !== localDay()) return;
    const usage = meteredUsage(event, at);
    if (!usage) return;
    totals = dayTotals(totals, day);
    addUsage(totals, usage);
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
        const date = localDay();
        const [account, recorded] = await Promise.all([balance(force), history.read(date)]);
        const day = dayTotals(totals, date);
        day.tokens += recorded.totals.tokens;
        day.pricedTokens += recorded.totals.pricedTokens;
        for (const currency of ["CNY", "USD"]) day.cost[currency] += recorded.totals.cost[currency];
        return Response.json({ ...account, historyPartial: recorded.partial, today: day.tokens, estimated: day.cost, pricedTokens: day.pricedTokens }, { headers });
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
