import { createReadStream, readFileSync, mkdirSync, writeFileSync, renameSync } from "node:fs";
import { Readable } from "node:stream";
import { homedir } from "node:os";
import { join } from "node:path";

export const name = "snowbreak-vow";
const root = new URL("../assets/", import.meta.url);
const catalogFile = new URL("crew.json", root);
const catalog = JSON.parse(readFileSync(catalogFile, "utf8"));
const api = "/api/snowbreak-vow";
const headers = { "cache-control": "no-store" };
const sourceId = "deepseek-official";
const number = value => typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0;
function localDay() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("-");
}

export function collectDeepSeekTokens(event) {
  const data = event?.data;
  if (event?.type !== "assistant/message" || data?.message?.source?.provider !== sourceId || !data.usage) return 0;
  return number(data.usage.inputTokens) + number(data.usage.cacheReadTokens) + number(data.usage.outputTokens);
}

export async function fetchBalance(credentials, request = fetch) {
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
    return balances.length ? { status: "ready", balances, at: Date.now() } : { status: "unavailable" };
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
  const today = () => totals?.day === localDay() ? number(totals.tokens) : 0;
  ctx.on("session/event", (_session, event) => {
    const tokens = collectDeepSeekTokens(event);
    if (!tokens) return;
    totals = { day: localDay(), tokens: today() + tokens };
    try {
      mkdirSync(local, { recursive: true });
      writeFileSync(journal + ".tmp", JSON.stringify(totals), { mode: 0o600 });
      renameSync(journal + ".tmp", journal);
    } catch {
      // This session's live counter is still available if the disk is read-only.
    }
  });

  ctx.inject(["connection", "credentials"], scope => scope.effect(() => {
    const { connection, credentials } = scope;
    let reading;
    let cached;
    let until = 0;
    let refreshedAt = 0;
    const balance = force => {
      const now = Date.now();
      if (!reading && (now >= until || (force && now - refreshedAt >= 8000))) {
        refreshedAt = now;
        reading = fetchBalance(credentials).then(result => {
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
        return Response.json({ ...await balance(force), today: today() }, { headers });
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