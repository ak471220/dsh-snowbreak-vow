window.__ModuleLoader__.load({ id: 'dsh-snowbreak-vow', factory(require) {
const module = { exports: {} };
const STYLE = ".sv-widget {\n  --sv-ink: #24384a;\n  --sv-gold: #ffe0a2;\n  --sv-paper: #f1f6f7;\n  --sv-shadow: 0 12px 32px #10203345;\n  font: 13px/1.45 \"Microsoft YaHei UI\", \"Segoe UI\", sans-serif;\n  pointer-events: none;\n}\n.sv-widget :is(button, input) { font: inherit; }\n.sv-widget button { cursor: pointer; }\n.sv-widget :is(button, label.sv-upload):focus-visible {\n  outline: 2px solid #d9a65e;\n  outline-offset: 2px;\n}\n.sv-widget :is(h2, h3, p) { margin: 0; }\n.sv-portrait,\n.sv-quota,\n.sv-voice,\n.sv-shade { position: fixed; pointer-events: auto; }\n.sv-widget button.sv-portrait {\n  appearance: none;\n  z-index: 1;\n  border: 0;\n  padding: 0;\n  overflow: hidden;\n  background: transparent;\n  cursor: grab;\n  user-select: none;\n  touch-action: none;\n  transform-origin: center bottom;\n}\n.sv-portrait img {\n  position: absolute;\n  display: block;\n  max-width: none;\n  max-height: none;\n  pointer-events: none;\n  transform-origin: center;\n}\n.sv-portrait canvas {\n  display: none;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n}\n.sv-portrait canvas[data-ready] { display: block; }\n.sv-portrait canvas[data-ready] + img { opacity: 0; }\n.sv-widget button.sv-portrait:active { cursor: grabbing; scale: .985 .968; }\n.sv-quota, .sv-voice {\n  z-index: 2;\n  box-sizing: border-box;\n  padding: 9px 11px;\n  border: 1px solid #ddc8a88a;\n  border-radius: 5px;\n  box-shadow: var(--sv-shadow);\n}\n.sv-quota {\n  max-height: calc(100dvh - 8px);\n  padding: 6px 8px;\n  border-color: transparent;\n  border-radius: 4px;\n  box-shadow: none;\n  display: flex;\n  flex-direction: column;\n  color: #fff;\n  background: transparent center / contain no-repeat;\n  text-shadow: 0 1px 4px #17121c, 1px 0 #242034, -1px 0 #242034, 0 -1px #242034;\n}\n.sv-widget header, .sv-buttons, .sv-source, .sv-setting-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.sv-widget header { justify-content: space-between; }\n.sv-widget header b { font-size: 13px; }\n.sv-widget :is(.sv-buttons, .sv-voice header, .sv-settings) button,\n.sv-upload {\n  padding: 3px 6px;\n  color: inherit;\n  border: 1px solid #a5bbc279;\n  border-radius: 3px;\n  background: transparent;\n  text-shadow: inherit;\n}\n.sv-widget .sv-buttons button:hover { color: var(--sv-gold); }\n.sv-source { margin-top: 12px; }\n.sv-source select { font: inherit; color: var(--sv-ink); }\n.sv-quota .sv-buttons { gap: 2px; }\n.sv-widget .sv-quota .sv-buttons button {\n  display: grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: 0;\n  color: inherit;\n  background: transparent;\n  text-shadow: inherit;\n}\n.sv-widget .sv-quota .sv-buttons button:hover { color: var(--sv-gold); }\n.sv-daily { display: flex; align-items: baseline; flex-wrap: wrap; gap: 5px; margin-top: 2px; }\n.sv-daily span { font-size: 12px; }\n.sv-daily strong { font-size: 14px; font-variant-numeric: tabular-nums; }\n.sv-quota .sv-content {\n  overflow: auto;\n  margin-top: auto;\n  padding-top: 3px;\n  scrollbar-width: thin;\n}\n.sv-message { padding: 4px 0; font-weight: 650; }\n.sv-balances { display: flex; gap: 10px; flex-wrap: wrap; }\n.sv-money { display: flex; flex-wrap: wrap; gap: 4px; align-items: baseline; }\n.sv-money strong { color: #fff3d3; font: 650 29px/1.05 Bahnschrift, \"Segoe UI\", sans-serif; }\n.sv-balances:has(.sv-money + .sv-money) .sv-money strong { font-size: 23px; }\n.sv-money small, .sv-reset { font-size: 11px; }\n.sv-peak {\n  --sv-period-color: #bce8ec;\n  align-self: flex-start;\n  flex: 0 0 auto;\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  max-width: 100%;\n  margin-top: 4px;\n  color: var(--sv-period-color);\n  font-size: 11px;\n  line-height: 1.3;\n  white-space: nowrap;\n}\n.sv-peak[data-period=\"peak\"] { --sv-period-color: #ffdfa0; }\n.sv-peak i {\n  box-sizing: border-box;\n  width: 7px;\n  height: 7px;\n  rotate: 45deg;\n  border: 1px solid var(--sv-period-color);\n  box-shadow: 0 0 1px 1px #242034;\n}\n.sv-peak span { opacity: .96; }\n.sv-peak time { margin-inline-start: 5px; color: #fff; font-variant-numeric: tabular-nums; }\n.sv-limits { display: flex; gap: 9px; }\n.sv-window { flex: 1; min-width: 0; }\n.sv-pair { display: flex; justify-content: space-between; gap: 4px; align-items: baseline; }\n.sv-pair strong { color: #fff0c7; font: 700 23px/1.1 Bahnschrift, \"Segoe UI\", sans-serif; }\n.sv-meter { height: 4px; margin: 4px 0; border: 1px solid #f1edff67; background: #131b3f5a; }\n.sv-meter i { display: block; height: 100%; background: var(--sv-gold); }\n.sv-voice {\n  max-height: calc(100dvh - 8px);\n  overflow: auto;\n  color: var(--sv-ink);\n  background: linear-gradient(135deg, #fbfcf9, #e4eff5);\n  border: 1px solid #a4b7c1;\n  box-shadow: none;\n}\n.sv-voice p { padding-top: 6px; }\n.sv-shade {\n  inset: 0;\n  display: grid;\n  place-items: center;\n  z-index: 3;\n  padding: 14px;\n  background: #14253866;\n}\n.sv-settings {\n  box-sizing: border-box;\n  width: min(100%, 580px);\n  max-height: 92vh;\n  overflow: auto;\n  border: 1px solid #89a0ae;\n  border-top: 3px solid #b0884a;\n  border-radius: 7px;\n  background: var(--sv-paper);\n  color: var(--sv-ink);\n  padding: 18px;\n  box-shadow: var(--sv-shadow);\n}\n.sv-settings button:hover, .sv-upload:hover { border-color: #547992; }\n.sv-settings h2 { font-size: 22px; }\n.sv-preview {\n  margin: 10px 0;\n  min-height: 90px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 3px 13px;\n  color: #f2f8ff;\n  border-left: 2px solid #bb935e;\n  background: linear-gradient(106deg, #203544, #687b9c);\n}\n.sv-preview strong { font-size: 22px; }\n.sv-preview img { width: 92px; height: 92px; object-fit: contain; }\n.sv-gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(57px, 1fr));\n  gap: 5px;\n}\n.sv-settings .sv-gallery button {\n  display: grid;\n  justify-items: center;\n  padding: 4px 1px;\n  background: #e5edf2;\n  font-size: 10px;\n}\n.sv-gallery img { width: 35px; height: 35px; object-fit: contain; }\n.sv-settings .sv-gallery button[aria-pressed=true] { color: #603d15; background: #f5e5c8; border-color: #b58e4a; }\n.sv-setting-row { gap: 22px; margin: 13px 0; flex-wrap: wrap; }\n.sv-setting-row label { display: flex; align-items: center; gap: 4px; }\n.sv-setting-row input { accent-color: #487485; }\n.sv-bg-setting {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding-top: 10px;\n  border-top: 1px solid #a7b8c5;\n}\n.sv-bg-setting img {\n  width: 116px;\n  aspect-ratio: 16 / 9;\n  object-fit: contain;\n  background: #26364c;\n}\n.sv-bg-setting p { color: #4a6073; margin-top: 5px; font-size: 11px; }\n.sv-upload { position: relative; display: inline-block; cursor: pointer; margin-right: 6px; }\n.sv-upload input { position: absolute; inset: 0; opacity: 0; width: 100%; cursor: pointer; }\n.sv-upload:focus-within { outline: 2px solid #d9a65e; outline-offset: 2px; }\n\n.sv-dialogue-editor{margin:12px 0}.sv-dialogue-editor textarea{display:block;box-sizing:border-box;width:100%;margin:6px 0;padding:8px;font:inherit;resize:vertical}.sv-dialogue-editor span{margin-left:8px}\n.sv-voice p{overflow-wrap:anywhere;max-height:32vh;overflow:auto}\n\n.sv-rotation{border:1px solid #b6c4ce;border-radius:6px;margin:14px 0;padding:12px}.sv-rotation legend{font-weight:700}.sv-rotation p{font-size:12px}.sv-rotation-row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px;margin:5px 0}.sv-rotation-row input[type=number]{width:7ch;margin-left:5px}.sv-slide-grid{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.sv-slide-grid button{display:grid}.sv-slide-grid img{width:64px;height:36px;object-fit:cover}\n\n.sv-alert-option { display: inline-flex; align-items: center; gap: 4px; margin: 4px 10px 4px 0; }\n.sv-alert-option input[type=number] { width: 5em; }\n\n.sv-widget[data-phone=true] {\n  -webkit-tap-highlight-color: transparent;\n  font-size: 14px;\n}\n.sv-widget[data-phone=true] .sv-portrait { -webkit-touch-callout: none; }\n.sv-widget[data-phone=true] :is(.sv-quota, .sv-voice) {\n  max-height: var(--sv-room);\n  overscroll-behavior: contain;\n}\n.sv-widget[data-phone=true] .sv-quota .sv-buttons button,\n.sv-widget[data-phone=true] :is(.sv-voice, .sv-settings) header button {\n  width: 38px;\n  height: 38px;\n  font-size: 20px;\n  line-height: 1;\n  touch-action: manipulation;\n}\n.sv-widget[data-phone=true] .sv-shade {\n  box-sizing: border-box;\n  grid-template: minmax(0, 1fr) / minmax(0, 1fr);\n  padding: max(8px, env(safe-area-inset-top)) max(8px, env(safe-area-inset-right))\n           max(8px, env(safe-area-inset-bottom)) max(8px, env(safe-area-inset-left));\n}\n.sv-widget[data-phone=true] .sv-settings {\n  max-height: 100%;\n  min-width: 0;\n  padding: 0 12px 14px;\n  border-radius: 14px;\n  overscroll-behavior: contain;\n  scroll-padding: 60px 0 10px;\n}\n.sv-widget[data-phone=true] .sv-settings > header {\n  position: sticky;\n  top: 0;\n  z-index: 1;\n  padding: 6px 0;\n  background: var(--sv-paper);\n  border-bottom: 1px solid #d3dfe4;\n}\n.sv-widget[data-phone=true] .sv-preview {\n  margin-top: 8px;\n  border-radius: 8px;\n  overflow-wrap: anywhere;\n}\n.sv-widget[data-phone=true] .sv-gallery {\n  grid-template-columns: repeat(auto-fit, minmax(60px, 1fr));\n  max-height: 232px;\n  overflow-y: auto;\n  padding: 2px;\n}\n.sv-widget[data-phone=true] .sv-gallery button {\n  border-radius: 7px;\n  font-size: 12px;\n  padding-block: 6px;\n}\n.sv-widget[data-phone=true] .sv-gallery img { width: 42px; height: 42px; }\n.sv-widget[data-phone=true] .sv-settings :is(button, select, .sv-upload, .sv-alert-option, .sv-setting-row label) {\n  min-height: 38px;\n  box-sizing: border-box;\n}\n.sv-widget[data-phone=true] .sv-settings .sv-upload { display: inline-flex; align-items: center; }\n.sv-widget[data-phone=true] .sv-setting-row { gap: 4px 18px; }\n.sv-widget[data-phone=true] .sv-setting-row label:first-child { width: 100%; }\n.sv-widget[data-phone=true] .sv-setting-row input[type=range] { flex: 1; min-width: 0; }\n.sv-widget[data-phone=true] .sv-settings :is(input, select, textarea) {\n  box-sizing: border-box;\n  max-width: 100%;\n  font-size: 16px;\n}\n.sv-widget[data-phone=true] .sv-settings input[type=checkbox] { width: 18px; height: 18px; }\n.sv-widget[data-phone=true] .sv-settings input[type=number] { min-height: 36px; }\n.sv-widget[data-phone=true] .sv-rotation { min-inline-size: 0; padding: 8px; }\n";
const shanghaiOffset = 8 * 3_600_000;
const dayLength = 24 * 3_600_000;
const peakStarts = [9, 14];
const peakEnds = [12, 18];
// State Council holiday closures. DeepSeek lists weekends as off-peak as well.
const holidays = {
  2026: [[101, 103], [215, 223], [404, 406], [501, 505], [619, 621], [925, 927], [1001, 1007]],
  2027: [[101, 103], [205, 213], [403, 405], [501, 505], [609, 609], [915, 915], [1001, 1007]],
};

function pricingPeriod(now) {
  const local = new Date(now + shanghaiOffset);
  const midnight = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
  const isWeekday = date => date.getUTCDay() >= 1 && date.getUTCDay() <= 5;
  const isHoliday = (date, ranges) => {
    const md = (date.getUTCMonth() + 1) * 100 + date.getUTCDate();
    return ranges.some(([first, last]) => first <= md && md <= last);
  };
  const ranges = holidays[local.getUTCFullYear()];
  if (!ranges && isWeekday(local)) return null;
  const hour = local.getUTCHours();
  const hot = !!ranges && !isHoliday(local, ranges) && isWeekday(local) &&
    peakStarts.some((start, index) => hour >= start && hour < peakEnds[index]);
  for (let day = midnight; day <= midnight + 14 * dayLength; day += dayLength) {
    const date = new Date(day);
    if (!isWeekday(date)) continue;
    const period = holidays[date.getUTCFullYear()];
    if (!period) break;
    if (isHoliday(date, period)) continue;
    for (const hour of hot ? peakEnds : peakStarts) {
      const next = day + hour * 3_600_000 - shanghaiOffset;
      if (next > now) return { hot, next };
    }
  }
  return { hot, next: null };
}
// Keep one state per quota window or currency. An unavailable reading never changes it.
function quotaTransition(previous, value, threshold, cycle) {
  const low = value <= threshold;
  const empty = value <= 0;
  let event = "";
  if (previous?.empty && !empty) event = "quotaBack";
  else if (low && (!previous?.low || previous.cycle !== cycle)) event = "quotaLow";
  return { state: { low, empty, cycle }, event };
}
function lowPeriodStarted(before, after, now) {
  return !!(before?.hot && before.next && before.next <= now && after && !after.hot);
}
const { createElement: h, useEffect, useLayoutEffect, useRef, useState } = require("react");
const api = "/api/snowbreak-vow/";
const registry = "dsh-snowbreak-vow";
const storage = registry + ":preferences";
const defaults = { role: "acacia", source: "auto", x: 1, y: 1, size: 144, phoneSize: 84, mirror: false, tapSound: true, customDialogue: {}, customAddresses: {}, rotateRole: false, rotateBackdrop: false, roleSeconds: 600, slideSeconds: 30 };
const alertDefaults = { warnLow: true, warnBack: true, warnOffpeak: true, low: 20, lowCNY: 5, lowUSD: 1 };
const sources = { auto: "自动", deepseek: "DeepSeek", codex: "Codex" };
const cap = (n, min, max) => Math.max(min, Math.min(max, n));
const art = id => api + "art/" + id + ".png";
const defaultArt = art("quota");
function viewportSize() {
  const root = document.documentElement;
  const phone = root.classList.contains("dshm-phone");
  const view = phone && window.visualViewport;
  const width = view ? view.width : root.clientWidth;
  const height = view ? view.height : root.clientHeight;
  const left = view ? view.offsetLeft : 0;
  const top = view ? view.offsetTop : 0;
  let bottom = height;
  if (phone) {
    const seats = document.querySelectorAll('[data-composer-seat], [class*="composerSeat"]');
    for (const seat of seats) {
      const rect = seat.getBoundingClientRect();
      if (rect.width && rect.height && rect.top > top + 80 && rect.top < top + height) {
        bottom = Math.min(bottom, rect.top - top);
      }
    }
  }
  return { width, height, left, top, bottom, phone };
}
const wholeImage = { left: 0, top: 0, right: 1, bottom: 1, aspect: 1 };

function imageBounds(image, width, height) {
  const canvas = document.createElement("canvas");
  const sample = 320 / Math.max(width, height);
  canvas.width = Math.max(1, Math.round(width * sample));
  canvas.height = Math.max(1, Math.round(height * sample));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  let left = canvas.width, top = canvas.height, right = 0, bottom = 0;
  let hasTransparency = false;
  for (let y = 0, index = 3; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++, index += 4) {
      const alpha = pixels[index];
      hasTransparency ||= alpha < 16;
      if (alpha <= 32) continue;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x + 1);
      bottom = Math.max(bottom, y + 1);
    }
  }
  if (right <= left || bottom <= top) return null;
  return { left: left / canvas.width, top: top / canvas.height, right: right / canvas.width,
    bottom: bottom / canvas.height, aspect: width / height, hasTransparency };
}

function portraitFrame(bounds, size, mirror) {
  const visibleWidth = bounds.aspect * (bounds.right - bounds.left);
  const visibleHeight = bounds.bottom - bounds.top;
  const imageHeight = size / Math.max(visibleWidth, visibleHeight);
  const imageWidth = imageHeight * bounds.aspect;
  return {
    width: imageHeight * visibleWidth,
    height: imageHeight * visibleHeight,
    imageWidth, imageHeight,
    imageX: -imageWidth * (mirror ? 1 - bounds.right : bounds.left),
    imageY: -imageHeight * bounds.top,
  };
}

function useScreenRatio() {
  const [ratio, setRatio] = useState(() => window.devicePixelRatio || 1);
  useEffect(() => {
    const query = matchMedia("(resolution: " + ratio + "dppx)");
    const update = () => setRatio(window.devicePixelRatio || 1);
    query.addEventListener("change", update);
    update();
    return () => query.removeEventListener("change", update);
  }, [ratio]);
  return ratio;
}

// Restore a little local contrast lost in minification, keeping transparent outlines intact.
function sharpenPortrait(ctx, width, height) {
  const frame = ctx.getImageData(0, 0, width, height);
  const pixels = frame.data;
  const source = pixels.slice();
  const stride = width * 4;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * stride + x * 4;
      const alpha = i + 3;
      if (Math.min(source[alpha], source[alpha - 4], source[alpha + 4],
        source[alpha - stride], source[alpha + stride]) < 245) continue;
      for (let c = i; c < i + 3; c++) {
        const average = (source[c - 4] + source[c + 4] + source[c - stride] + source[c + stride]) / 4;
        pixels[c] = source[c] + cap((source[c] - average) * 0.55, -12, 12);
      }
    }
  }
  ctx.putImageData(frame, 0, 0);
}

function PortraitBitmap({ imageRef, bounds, width, height, mirror }) {
  const canvasRef = useRef(null);
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!image || !bounds) return;
    let current = true;
    async function paint() {
      const x = Math.round(bounds.left * image.naturalWidth);
      const y = Math.round(bounds.top * image.naturalHeight);
      const w = Math.max(1, Math.round(bounds.right * image.naturalWidth) - x);
      const h = Math.max(1, Math.round(bounds.bottom * image.naturalHeight) - y);
      const bitmap = await createImageBitmap(image, x, y, w, h, {
        resizeWidth: Math.min(w, width * 3), resizeHeight: Math.min(h, height * 3), resizeQuality: "high",
      });
      try {
        if (!current) return;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.clearRect(0, 0, width, height);
        // Resolve fine hair and eyelash edges at the final display size.
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(bitmap, 0, 0, width, height);
        if (width < w && height < h) sharpenPortrait(ctx, width, height);
        canvas.dataset.ready = "true";
      } finally {
        bitmap.close();
      }
    }
    // The original image is visible while rendering and on unsupported browsers.
    paint().catch(() => {});
    return () => { current = false; delete canvas.dataset.ready; };
  }, [imageRef, bounds, width, height]);
  return h("canvas", { ref: canvasRef, width, height, "aria-hidden": true,
    style: { transform: mirror ? "scaleX(-1)" : undefined } });
}

function PeakClock() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const period = pricingPeriod(now);
  const seconds = period?.next ? Math.ceil((period.next - now) / 1000) : null;
  const clock = seconds === null ? "" : [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(value => String(value).padStart(2, "0")).join(":");
  return h("div", { className: "sv-peak", "data-period": !period ? "unknown" : period.hot ? "peak" : "offpeak",
    title: "北京时间 · 工作日 09:00–12:00、14:00–18:00 高峰，周末与法定节假日为低峰" },
    h("i", { "aria-hidden": true }), h("b", null, !period ? "时段待同步" : period.hot ? "高峰时段" : "低峰时段"),
    clock && h("span", null, period.hot ? "距低峰" : "距高峰", h("time", null, clock)));
}

function validSeconds(n) { return Number.isInteger(n) && n >= 5 && n <= 86400; }
function getPreferences() {
  try {
    const raw = JSON.parse(localStorage.getItem(storage)) || {};
    const alerts = { ...alertDefaults };
    for (const key of ["warnLow", "warnBack", "warnOffpeak"]) alerts[key] = raw[key] !== false;
    for (const key of ["low", "lowCNY", "lowUSD"]) {
      const max = key === "low" ? 100 : 1e9;
      if (Number.isFinite(raw[key]) && raw[key] >= 0 && raw[key] <= max) alerts[key] = raw[key];
    }
    return {
      ...alerts,
      rotateRole: raw.rotateRole === true, rotateBackdrop: raw.rotateBackdrop === true,
      roleSeconds: validSeconds(raw.roleSeconds) ? raw.roleSeconds : defaults.roleSeconds,
      slideSeconds: validSeconds(raw.slideSeconds) ? raw.slideSeconds : defaults.slideSeconds,
      role: typeof raw.role === "string" ? raw.role : defaults.role,
      source: Object.hasOwn(sources, raw.source) ? raw.source : defaults.source,
      x: Number.isFinite(raw.x) && raw.x !== .98 ? cap(raw.x, 0, 1) : defaults.x,
      y: Number.isFinite(raw.y) && raw.y !== .98 ? cap(raw.y, 0, 1) : defaults.y,
      size: Number.isFinite(raw.size) ? cap(raw.size, 96, 220) : defaults.size,
      phoneSize: Number.isFinite(raw.phoneSize) ? cap(raw.phoneSize, 56, 128) : defaults.phoneSize,
      mirror: raw.mirror === true,
      tapSound: raw.tapSound !== false,
      customAddresses: Object.fromEntries(Object.entries(raw.customAddresses || {}).filter(
        ([id,v]) => /^[\w-]+$/.test(id) && typeof v === "string" && v.trim() && v.length <= 20
      )),
      customDialogue: Object.fromEntries(Object.entries(raw.customDialogue || {}).filter(
        ([id, value]) => /^[\w-]+$/.test(id) && typeof value === "string" && value.length <= 4000 && value.trim()
      )),
    };
  } catch { return { ...defaults, ...alertDefaults }; }
}
function providerId() {
  // The model picker publishes the exact provider ID on the active trigger.
  const labels = document.querySelectorAll('button [class*="_triggerLabel"] [data-provider-id][data-model-id]');
  return [...labels].find(label => label.getClientRects().length)?.dataset.providerId || "";
}
function currentSource(provider) {
  if (provider === "deepseek-official" || provider === "deepseek-account") return "deepseek";
  if (provider === "openai-codex") return "codex";
  return "";
}
function openBackgrounds() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(registry, 1);
    req.onupgradeneeded = () => req.result.createObjectStore("backgrounds");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function slideKeys() {
  const db = await openBackgrounds();
  try {
    return await new Promise((resolve, reject) => {
      const req = db.transaction("backgrounds").objectStore("backgrounds")
        .getAllKeys(IDBKeyRange.bound("slide:", "slide:\uffff"));
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } finally { db.close(); }
}
function SlideThumb({ id, index, remove }) {
  const url = useRoleImage(id, "", 0);
  return h("button", { type: "button", title: "移除第 " + (index + 1) + " 张", onClick: () => remove(id) },
    url && h("img", { src: url, alt: "", loading: "lazy" }), "移除");
}
async function storedImage(id, replacement) {
  const db = await openBackgrounds();
  try {
    return await new Promise((resolve, reject) => {
      const read = replacement === undefined;
      const tx = db.transaction("backgrounds", read ? "readonly" : "readwrite");
      const items = tx.objectStore("backgrounds");
      const req = read ? items.get(id) : replacement === null ? items.delete(id) : items.put(replacement, id);
      tx.oncomplete = () => resolve(req.result);
      tx.onabort = tx.onerror = () => reject(tx.error);
    });
  } finally { db.close(); }
}
function useRoleImage(id, key, revision) {
  const [image, setImage] = useState(null);
  useEffect(() => {
    if (!id) return;
    let active = true;
    let url;
    storedImage(key + id).then(data => {
      if (!active) return;
      url = data ? URL.createObjectURL(data) : undefined;
      setImage(url ? { id, url } : null);
    }).catch(() => { if (active) setImage(null); });
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [id, key, revision]);
  return image?.id === id ? image?.url : undefined;
}
async function readDeepSeek(force, signal) {
  const res = await fetch(api + (force ? "deepseek?refresh=1" : "deepseek"), { signal, credentials: "same-origin", cache: "no-store" });
  if (!res.ok) throw Error("DeepSeek 读数暂不可用");
  return res.json();
}
async function readCodex(rpc, force, signal) {
  const res = await rpc.call("/api", "codex-subscription/usage", { force }, signal);
  if (!res?.ok) {
    return { status: /not signed in|sign-in needs/i.test(res?.error?.message ?? "") ? "login" : "unavailable" };
  }
  const bucket = res.value?.rateLimits?.find(limit => limit.id === "codex");
  const windows = (bucket?.windows || []).filter(w =>
    Number.isFinite(w?.remainingPercent) && Number.isFinite(w?.windowSeconds) && w.windowSeconds > 0
  ).map(w => ({
    left: cap(w.remainingPercent, 0, 100),
    seconds: w.windowSeconds,
    reset: Number.isFinite(w.resetsAt) ? w.resetsAt : null,
  })).sort((a, b) => b.seconds - a.seconds);
  return windows.length ? { status: "ready", windows } : { status: "unavailable" };
}
function formatWindow(s) {
  if (s === 604800) return "每周";
  if (s === 86400) return "每日";
  return s % 3600 === 0 ? s / 3600 + " 小时" : Math.round(s / 60) + " 分钟";
}
function percentage(w) {
  return w.left.toLocaleString("zh-CN", { maximumFractionDigits: 1 }) + "%";
}
function expired(w, now) {
  return w.reset > 0 && w.reset * 1000 <= now;
}
function resetTime(w) {
  return w.reset ? new Date(w.reset * 1000).toLocaleString("zh-CN", {
    month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false,
  }) + " 重置" : "重置时间待同步";
}
function spendReading(data) {
  const currency = data.balances?.length === 1 && data.balances[0].currency === "USD" ? "USD" : "CNY";
  const amount = data.estimated?.[currency];
  const partial = data.historyPartial || data.pricedTokens < data.today;
  if (!Number.isFinite(amount) || (partial && !data.pricedTokens)) return { label: "今日预估", value: "待计价" };
  const symbol = currency === "USD" ? "$" : "¥";
  const value = amount > 0 && amount < 0.0001 ? "< " + symbol + "0.0001" :
    symbol + amount.toFixed(amount > 0 && amount < 0.01 ? 4 : 2);
  return { label: partial ? "部分预估" : "今日预估", value };
}
function quotaReading(source, data) {
  if (!source) return h("p", { className: "sv-message" }, "当前会话没有匹配的读数来源。可在伴侣设置中选择额度来源。");
  if (!data) return h("p", { className: "sv-message" }, "正在同步…");
  if (source === "deepseek") {
    const spend = spendReading(data);
    return h("div", { className: "sv-read" },
      data.status === "ready"
        ? h("div", { className: "sv-balances" }, data.balances.map(({ currency, amount, change }) =>
          h("div", { className: "sv-money", key: currency }, h("strong", null, amount), h("small", null, currency),
            change && h("small", { className: "sv-change", title: "与上次官方余额读数之差，包含整个账户的变化" },
              "较上次 " + change))))
        : h("p", { className: "sv-message" }, ({
          "no-key": "请先在 DSH 模型设置中配置 DeepSeek 官方 API Key。",
          auth: "DeepSeek API 凭据需更新。",
        })[data.status] || "DeepSeek 余额暂不可用。"),
      Number.isFinite(data.today) && h("div", { className: "sv-daily",
        title: "含本机 DSH 的 DeepSeek 账号登录与 API Key 回复，统一按 API 单价折算。实际扣费以账单为准。" },
        h("span", null, spend.label), h("strong", null, spend.value))
    );
  }
  if (data.status !== "ready") {
    return h("p", { className: "sv-message" }, data.status === "login"
      ? "请在 DSH 的 Codex 订阅插件中登录。"
      : "Codex 读数暂不可用。请确认订阅插件已启用并登录。");
  }
  const now = Date.now();
  return h("div", { className: "sv-limits" }, data.windows.map(w => {
    const pending = expired(w, now);
    return h("div", { className: "sv-window", key: w.seconds },
      h("div", { className: "sv-pair" }, h("span", null, formatWindow(w.seconds)),
        h("strong", null, pending ? "—" : percentage(w))),
      h("div", { className: "sv-meter", "aria-hidden": true, style: pending ? { visibility: "hidden" } : undefined },
        !pending && h("i", { style: { width: w.left + "%" } })),
      h("div", { className: "sv-reset" }, pending ? "已到重置时间，待同步" : resetTime(w)));
  }));
}

function Widget({ rpc }) {
  const [prefs, setPrefs] = useState(getPreferences);
  const [crew, setCrew] = useState([]);
  const [panel, setPanel] = useState("");
  const [records, setRecords] = useState(null);
  const [notice, setNotice] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [activeAlert, setActiveAlert] = useState(null);
  const states = useRef({});
  const watching = prefs.warnLow || prefs.warnBack;
  useEffect(() => {
    if (!prefs.warnOffpeak) return;
    let period = pricingPeriod(Date.now());
    const tick = () => {
      const now = Date.now();
      const next = pricingPeriod(now);
      if (lowPeriodStarted(period, next, now)) {
        setAlerts(queue => [...queue, { kind: "offpeak", text: "DeepSeek 已进入低峰时段。" }]);
      }
      period = next;
    };
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [prefs.warnOffpeak]);
  const [current, setCurrent] = useState(providerId);
  const [wall, setWall] = useState(viewportSize);
  const [float, setFloat] = useState(null);
  const [backgroundRevision, setBackgroundRevision] = useState(0);
  const [portraitRevision, setPortraitRevision] = useState(0);
  const portraitRef = useRef(null);
  const ratio = useScreenRatio();
  const [photoBounds, setPhotoBounds] = useState(null);
  const [panelHeight, setPanelHeight] = useState(0);
  const [update, setUpdate] = useState(0);
  const panelBox = useRef(null);
  const drag = useRef(null);
  const audio = useRef(null);
  const suppressed = useRef(false);
  const line = useRef(0);
  const savingImage = useRef(false);
  const forceNext = useRef(false);
  const role = crew.find(c => c.id === prefs.role) || crew[0];
  useEffect(() => {
    if (panel || !role || !alerts.length) return;
    setActiveAlert(alerts[0]);
    setAlerts(queue => queue.slice(1));
    setPanel("alert");
  }, [panel, role, alerts]);
  const source = prefs.source === "auto"
    ? currentSource(current) || (wall.phone && !current ? "deepseek" : "")
    : prefs.source;
  const customPortrait = useRoleImage(role?.id, "portrait:", portraitRevision);
  const portrait = customPortrait || (role && art(role.id));
  const roleBackdrop = useRoleImage(role?.id, "", backgroundRevision) || defaultArt;
  const [slides, setSlides] = useState([]);
  const [slideIndex, setSlideIndex] = useState(0);
  const [galleryBusy, setGalleryBusy] = useState(false);
  const slideId = slides.length ? slides[slideIndex % slides.length] : null;
  const slide = useRoleImage(prefs.rotateBackdrop ? slideId : null, "", 0);
  const backdrop = slide || roleBackdrop;
  useEffect(() => {
    let active = true;
    slideKeys().then(keys => { if (active) setSlides(keys); }).catch(() => {});
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!prefs.rotateBackdrop || slides.length < 2) return;
    const timer = setInterval(() => setSlideIndex(n => (n + 1) % slides.length), prefs.slideSeconds * 1000);
    return () => clearInterval(timer);
  }, [prefs.rotateBackdrop, prefs.slideSeconds, slides.length]);
  const editing = panel === "settings";
  useEffect(() => {
    if (!prefs.rotateRole || editing || crew.length < 2) return;
    const timer = setTimeout(() => {
      const others = crew.filter(c => c.id !== role.id);
      const next = others[Math.floor(Math.random() * others.length)];
      line.current = 0; setNotice(null); setPanel("");
      setPrefs(previous => ({ ...previous, role: next.id }));
    }, prefs.roleSeconds * 1000);
    return () => clearTimeout(timer);
  }, [prefs.rotateRole, prefs.roleSeconds, role?.id, editing, crew]);
  async function editGallery(files, removeId) {
    if (galleryBusy) return;
    setGalleryBusy(true);
    let added = 0;
    try {
      if (removeId) await storedImage(removeId, null);
      else for (const file of files) {
        if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 16 * 1024 * 1024) continue;
        try { (await createImageBitmap(file)).close(); } catch { continue; }
        await storedImage("slide:" + Date.now() + "-" + crypto.randomUUID(), file); added++;
      }
      setNotice({ type: "gallery", text: removeId ? "已移除图片" : "已添加 " + added + " / " + files.length + " 张图片" });
    } catch { setNotice({ type: "gallery", text: "图库保存失败，请检查本地存储空间" }); }
    finally {
      try { setSlides(await slideKeys()); } finally { setGalleryBusy(false); }
    }
  }
  const { phone, width: screenWidth, height: screenHeight } = wall;
  const inset = phone ? 8 : 0;
  const room = Math.max(1, wall.bottom - 2 * inset);
  const preferredSize = phone ? prefs.phoneSize : prefs.size;
  const size = Math.min(preferredSize, Math.max(1, screenWidth - 2 * inset), room);
  const bounds = photoBounds?.url === portrait ? photoBounds?.bounds : null;
  const visual = portraitFrame(bounds || wholeImage, size, prefs.mirror);
  const pixelWidth = Math.max(1, Math.round(visual.width * ratio));
  const pixelHeight = Math.max(1, Math.round(visual.height * ratio));
  const span = [Math.max(0, screenWidth - 2 * inset - visual.width), Math.max(0, room - visual.height)];
  const x = float ? cap(float[0], 0, span[0]) : prefs.x * span[0];
  const y = float ? cap(float[1], 0, span[1]) : prefs.y * span[1];
  const width = Math.max(1, Math.min(phone ? 312 : 276, screenWidth - (phone ? 16 : 8)));
  const quotaHeight = Math.max(1, Math.min(width * 9 / 16, wall.bottom - 8));
  let left = wall.left + cap(x + inset + visual.width / 2 - width / 2, 4, Math.max(4, screenWidth - width - 4));
  const cardHeight = panel === "quota" ? quotaHeight : panelHeight || quotaHeight;
  const below = y + inset + visual.height + 5;
  const above = y + inset - cardHeight - 5;
  // In landscape there may be room beside the character but none above or below.
  if (phone && above < 4 && below + cardHeight + 4 > wall.bottom) {
    const right = x + inset + visual.width + 6;
    if (right + width <= screenWidth - 4) left = wall.left + right;
    else if (x + inset >= width + 10) left = wall.left + x + inset - width - 6;
  }
  const top = wall.top + cap(below + cardHeight + 4 <= wall.bottom || above < 4 && wall.bottom - below > y ? below : above,
    4, Math.max(4, wall.bottom - cardHeight - 4));
  const patch = changes => setPrefs(before => ({ ...before, ...changes }));

  useEffect(() => {
    const controller = new AbortController();
    fetch(api + "crew", { credentials: "same-origin", signal: controller.signal })
      .then(res => { if (!res.ok) throw Error(); return res.json(); })
      .then(values => { if (Array.isArray(values)) setCrew(values); })
      .catch(() => {});
    const resize = () => {
      const next = viewportSize();
      setWall(previous => Object.keys(next).every(key => previous[key] === next[key]) ? previous : next);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(document.documentElement);
    const flags = new MutationObserver(resize);
    flags.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.visualViewport?.addEventListener("resize", resize);
    window.visualViewport?.addEventListener("scroll", resize);
    window.addEventListener("resize", resize);
    resize();
    return () => {
      controller.abort();
      observer.disconnect();
      flags.disconnect();
      clearTimeout(drag.current?.hold);
      window.visualViewport?.removeEventListener("resize", resize);
      window.visualViewport?.removeEventListener("scroll", resize);
      window.removeEventListener("resize", resize);
      const context = audio.current;
      audio.current = null;
      void context?.close().catch(() => {});
    };
  }, []);
  useEffect(() => {
    if (!phone) return;
    // The host replaces the composer on navigation and grows it while typing.
    const sync = () => {
      const next = viewportSize();
      setWall(previous => previous.bottom === next.bottom ? previous : next);
    };
    const timer = setInterval(sync, 500);
    return () => clearInterval(timer);
  }, [phone]);
  useEffect(() => {
    if (!phone || !editing) return;
    const field = document.activeElement;
    if (field?.matches(".sv-settings input, .sv-settings textarea")) {
      field.scrollIntoView({ block: "nearest" });
    }
  }, [phone, editing, screenHeight, wall.top]);
  useEffect(() => {
    if (panel !== "quota" && panel !== "voice" && panel !== "alert") return;
    const node = panelBox.current;
    let timer;
    function resetTimer() {
      clearTimeout(timer);
      timer = setTimeout(() => setPanel(""), 15000);
    }
    const events = ["pointermove", "pointerdown", "click", "wheel", "keydown", "focusin"];
    resetTimer();
    for (const event of events) node.addEventListener(event, resetTimer, { passive: true });
    return () => {
      clearTimeout(timer);
      for (const event of events) node.removeEventListener(event, resetTimer);
    };
  }, [panel]);
  useLayoutEffect(() => {
    const node = panelBox.current;
    if (!node) return;
    const measure = () => setPanelHeight(node.getBoundingClientRect().height);
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return () => observer.disconnect();
  }, [panel]);
  useEffect(() => {
    try { localStorage.setItem(storage, JSON.stringify(prefs)); } catch {}
  }, [prefs]);
  useEffect(() => {
    if (prefs.source !== "auto" || (!watching && !panel)) return;
    const sync = () => setCurrent(providerId());
    sync();
    const timer = setInterval(sync, 650);
    return () => clearInterval(timer);
  }, [prefs.source, watching, !!panel]);
  const readingQuota = panel === "quota";
  const resetChecked = useRef(0);
  useEffect(() => {
    if ((!readingQuota && !watching) || source !== "codex" ||
        records?.source !== "codex" || records.data.status !== "ready") return;
    // Recheck each reset once, even if the host keeps returning the old window.
    const now = Date.now();
    const resets = records.data.windows.map(w => w.reset).filter(t => t > resetChecked.current);
    const next = Math.min(...resets) * 1000;
    // The normal poll will reschedule distant deadlines.
    if (next - now <= 90000) {
      const timer = setTimeout(() => {
        const due = Math.max(0, ...resets.filter(t => t * 1000 <= Date.now()));
        if (due <= resetChecked.current) return;
        resetChecked.current = due;
        forceNext.current = true;
        setUpdate(n => n + 1);
      }, Math.max(0, next - now + 10));
      return () => clearTimeout(timer);
    }
  }, [readingQuota, watching, source, records]);
  useEffect(() => {
    if ((!readingQuota && !watching) || !source) return;
    const controller = new AbortController();
    let fetching = false;
    const read = async (force = false) => {
      if (fetching) return;
      fetching = true;
      try {
        const timeout = AbortSignal.any([controller.signal, AbortSignal.timeout(28000)]);
        const data = source === "codex" ? await readCodex(rpc, force, timeout) : await readDeepSeek(force, timeout);
        if (controller.signal.aborted) return;
        setRecords({ source, data });
        if (data.status !== "ready" || !watching) return;
        const readings = source === "codex" ? data.windows
          .filter(w => !expired(w, Date.now()))
          .map(w => ({ key: "codex:" + w.seconds, value: w.left, threshold: prefs.low,
            cycle: w.reset || 0, text: "Codex " + formatWindow(w.seconds) + "剩余 " + percentage(w) }))
          : data.balances.map(b => ({ key: "deepseek:" + b.currency, value: Number(b.amount),
            threshold: b.currency === "CNY" ? prefs.lowCNY : prefs.lowUSD, cycle: 0,
            text: "DeepSeek 余额 " + b.amount + " " + b.currency }));
        const grouped = new Map();
        for (const reading of readings) {
          if (!Number.isFinite(reading.value)) continue;
          const key = storage + ":alert:" + reading.key;
          let previous = states.current[key];
          try { previous = JSON.parse(localStorage.getItem(key)) || previous; } catch {}
          const { state, event } = quotaTransition(previous, reading.value, reading.threshold, reading.cycle);
          states.current[key] = state;
          try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
          if (event && prefs[event === "quotaLow" ? "warnLow" : "warnBack"]) {
            grouped.set(event, [...(grouped.get(event) || []), reading.text]);
          }
        }
        if (grouped.size) setAlerts(queue => [...queue, ...Array.from(grouped,
          ([kind, texts]) => ({ kind, text: texts.join("，") }))]);
      } catch {
        if (!controller.signal.aborted) setRecords({ source, data: { status: "unavailable" } });
      } finally {
        fetching = false;
      }
    };
    void read(forceNext.current);
    forceNext.current = false;
    const timer = readingQuota && source === "deepseek"
      ? setInterval(() => read(true), 10000)
      : setInterval(read, 60000);
    return () => { controller.abort(); clearInterval(timer); };
  }, [readingQuota, source, update, rpc, watching, prefs.warnLow, prefs.warnBack, prefs.low, prefs.lowCNY, prefs.lowUSD]);
  useEffect(() => {
    if (!panel) return;
    const esc = e => { if (e.key === "Escape" && !e.defaultPrevented) setPanel(""); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [panel]);

  async function playTap() {
    if (!prefs.tapSound || !window.AudioContext) return;
    try {
      audio.current ??= new AudioContext();
      const context = audio.current;
      if (context.state === "suspended") await context.resume();
      const start = context.currentTime;
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.frequency.setValueAtTime(680, start);
      tone.frequency.exponentialRampToValueAtTime(360, start + 0.065);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.052, start + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.075);
      tone.connect(gain).connect(context.destination);
      tone.onended = () => { tone.disconnect(); gain.disconnect(); };
      tone.start(start);
      tone.stop(start + 0.08);
    } catch {
      // A blocked audio context should leave taps usable.
    }
  }
  function tap() {
    if (suppressed.current) { suppressed.current = false; return; }
    void playTap();
    setNotice(null);
    if (panel === "quota") {
      line.current += 1;
      setPanel("voice");
    } else if (panel) setPanel("");
    else { setCurrent(providerId()); setPanel("quota"); }
  }
  function pointerDown(event) {
    if (event.button !== 0 || !event.isPrimary) return;
    suppressed.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
    const gesture = { id: event.pointerId, sx: event.clientX, sy: event.clientY, x, y, moved: false };
    drag.current = gesture;
    if (phone && event.pointerType === "touch") {
      gesture.hold = setTimeout(() => {
        if (drag.current === gesture && !gesture.moved) openSettings();
      }, 480);
    }
  }
  function openSettings() {
    const gesture = drag.current;
    if (gesture?.moved) return;
    clearTimeout(gesture?.hold);
    drag.current = null;
    suppressed.current = true;
    setNotice(null);
    setPanel("settings");
  }
  function pointerMove(event) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.sx, dy = event.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < (phone && event.pointerType === "touch" ? 9 : 5)) return;
    clearTimeout(d.hold);
    d.moved = true;
    setFloat([d.x + dx, d.y + dy]);
  }
  function pointerEnd(event, save) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    clearTimeout(d.hold);
    drag.current = null;
    if (d.moved) {
      suppressed.current = save;
      if (save) {
        const rel = (delta, origin, max) => {
          const val = cap(origin + delta, 0, max);
          if (val <= 16 && val <= max - val) return 0;
          return max - val <= 16 ? 1 : val / max;
        };
        patch({ x: rel(event.clientX - d.sx, d.x, span[0]), y: rel(event.clientY - d.sy, d.y, span[1]) });
      }
    }
    setFloat(null);
  }
  async function saveImage(file, type) {
    if (!role || savingImage.current) return;
    const id = role.id;
    const isPortrait = type === "portrait";
    const label = isPortrait ? "立绘" : "背景";
    savingImage.current = true;
    try {
      if (file) {
        const allowed = isPortrait ? ["image/png", "image/webp"] : ["image/png", "image/jpeg", "image/webp"];
        if (!allowed.includes(file.type) || file.size > 16 * 1024 * 1024)
          throw Error(isPortrait ? "请选择 16 MB 以内的透明 PNG 或 WebP" : "请选择 16 MB 以内的 PNG、JPEG 或 WebP");
        const picture = await createImageBitmap(file);
        try {
          if (isPortrait && !imageBounds(picture, picture.width, picture.height)?.hasTransparency)
            throw Error("请选择透明底的 PNG 或 WebP 立绘");
        } finally { picture.close(); }
      }
      await storedImage(isPortrait ? "portrait:" + id : id, file);
      (isPortrait ? setPortraitRevision : setBackgroundRevision)(n => n + 1);
      setNotice({ id, type, text: file ? "已保存当前伴侣的" + label : "已恢复默认" + label });
    } catch (error) {
      setNotice({ id, type, text: error?.message?.startsWith("请选择") ? error.message : label + "无法保存，请换一张图片重试" });
    } finally { savingImage.current = false; }
  }
  if (!role) return null;
  const button = (label, onClick, title = label, extra = {}) =>
    h("button", { type: "button", onClick, title, "aria-label": title, ...extra }, label);
  const imageSettings = (type, title, accept, image, restore, hint) =>
    h("div", { className: "sv-bg-setting" },
      h("img", { src: image, alt: title }),
      h("div", null, h("h3", null, title),
        h("label", { className: "sv-upload" }, "选择图片", h("input", {
          type: "file", accept, "aria-label": type === "portrait" ? "选择待机立绘" : "选择额度背景图片",
          onChange: e => { if (e.target.files[0]) void saveImage(e.target.files[0], type); e.target.value = ""; },
        })),
        restore && button("恢复默认", () => void saveImage(null, type), "恢复默认"),
        h("p", { role: "status" }, notice?.id === role.id && notice.type === type ? notice.text : hint)));
  const override = prefs.customAddresses[role.id] || "";
  const address = override || role.address;
  const addressed = text => override && role.address ? text.replaceAll(role.address, () => override) : text;
  const customText = prefs.customDialogue[role.id] || "";
  const lines = customText.split("\n").map(line => line.trim()).filter(Boolean);
  const dialogues = lines.length ? lines.map(text => text.replaceAll("{称呼}", () => address)) : role.lines.chat.map(addressed);
  return h("div", { className: "sv-widget", "data-source": source || "unknown", "data-phone": phone,
    style: phone ? { "--sv-room": Math.max(1, wall.bottom - 8) + "px" } : undefined },
    h("button", {
      className: "sv-portrait",
      type: "button", title: role.name + (phone ? " · 轻点看额度，长按设置" : " · 轻点看额度，右键设置"),
      "aria-label": role.name + "，查看额度",
      style: { left: Math.round((wall.left + inset + x) * ratio) / ratio, top: Math.round((wall.top + inset + y) * ratio) / ratio,
        width: pixelWidth / ratio, height: pixelHeight / ratio },
      onPointerDown: pointerDown, onPointerMove: pointerMove,
      onPointerUp: event => pointerEnd(event, true), onPointerCancel: event => pointerEnd(event, false),
      onLostPointerCapture: event => pointerEnd(event, false),
      onContextMenu: event => { event.preventDefault(); openSettings(); },
      onClick: tap,
    }, h(PortraitBitmap, { imageRef: portraitRef, bounds, width: pixelWidth, height: pixelHeight, mirror: prefs.mirror }),
    h("img", {
      ref: portraitRef, src: portrait, alt: "", draggable: false,
      onLoad: event => {
        const image = event.currentTarget;
        try {
          setPhotoBounds({ url: portrait, bounds: imageBounds(image, image.naturalWidth, image.naturalHeight) });
        } catch {
          setPhotoBounds({ url: portrait, bounds: wholeImage });
        }
      },
      style: { left: visual.imageX, top: visual.imageY, width: visual.imageWidth, height: visual.imageHeight,
        transform: prefs.mirror ? "scaleX(-1)" : undefined },
    })),
    panel === "alert" && activeAlert && h("section", { ref: panelBox, className: "sv-voice", role: "status", style: { left, top, width } },
      h("header", null, h("b", null, role.name + " · 提醒"), button("×", () => setPanel(""), "收起")),
      h("p", null, addressed(role.lines[activeAlert.kind]?.[0] || "")), h("small", null, activeAlert.text)),
    panel === "voice" && h("section", { ref: panelBox, className: "sv-voice", style: { left, top, width } },
      h("header", null, h("b", null, role.name + " · 悄悄话"), button("×", () => setPanel(""), "收起")),
      h("p", null, dialogues[(line.current - 1) % dialogues.length])),
    panel === "quota" && h("section", {
      ref: panelBox, className: "sv-quota", style: { left, top, width, height: quotaHeight, backgroundImage: 'url("' + backdrop + '")' },
      "aria-label": "尘白恒约额度卡",
    },
      h("header", null, h("b", null, source === "deepseek" ? "DeepSeek API 余额" : source === "codex" ? "Codex 订阅额度" : "额度与用量"),
        h("div", { className: "sv-buttons" },
          button("↻", () => { forceNext.current = true; setRecords(null); setUpdate(n => n + 1); }, "刷新读数"),
          button("⚙", () => { setNotice(null); setPanel("settings"); }, "伴侣设置"),
          button("×", () => setPanel(""), "收起"))),
      h("div", { className: "sv-content", "aria-live": "polite" },
        quotaReading(source, records?.source === source ? records.data : null)),
      source === "deepseek" && h(PeakClock)),
    panel === "settings" && h("div", { className: "sv-shade",
      style: phone ? { left: wall.left, top: wall.top, width: screenWidth, height: screenHeight } : undefined,
      onClick: event => { if (event.target === event.currentTarget) setPanel(""); } },
      h("section", { className: "sv-settings", role: "dialog", "aria-modal": true, "aria-label": "恒约伴侣设置" },
        h("header", null, h("h2", null, "恒约伴侣"), button("×", () => setPanel(""), "关闭设置")),
        h("div", { className: "sv-preview" },
          h("div", null, h("strong", null, role.name),
            h("p", null, address ? "她对你的称呼 · " + address : "")),
          h("img", { src: portrait, alt: role.name + "待机立绘" })),
        h("div", { className: "sv-gallery", "aria-label": "切换恒约伴侣" }, crew.map(item =>
          h("button", {
            key: item.id, type: "button", "aria-pressed": role.id === item.id,
            onClick: () => { line.current = 0; setNotice(null); patch({ role: item.id }); },
          }, h("img", { src: art(item.id), alt: "", loading: "lazy" }), item.name))),
        h("label", { className: "sv-source" }, "额度来源",
          h("select", { value: prefs.source, onChange: e => patch({ source: e.target.value }) },
            Object.entries(sources).map(([key, label]) => h("option", { key, value: key }, label)))),
        h("div", { className: "sv-setting-row" },
          h("label", null, "立绘大小 ", h("input", { type: "range", min: phone ? 56 : 96, max: phone ? 128 : 220,
            value: preferredSize,
            onChange: e => patch({ [phone ? "phoneSize" : "size"]: Number(e.target.value) }) })),
          h("label", null, h("input", { type: "checkbox", checked: prefs.mirror, onChange: e => patch({ mirror: e.target.checked }) }), " 水平翻转"),
          h("label", null, h("input", { type: "checkbox", checked: prefs.tapSound, onChange: e => patch({ tapSound: e.target.checked }) }), " 点击音效")),
        h("fieldset", { className: "sv-rotation" }, h("legend", null, "伴侣提醒"),
          ...[["warnLow","额度或余额偏低"],["warnBack","用尽的额度或余额恢复"],["warnOffpeak","DeepSeek 进入低峰"]].map(([key,label]) =>
            h("label", { key, className: "sv-alert-option" }, h("input", { type: "checkbox", checked: prefs[key],
              onChange: e => patch({ [key]: e.target.checked }) }), label)),
          ...[["low","Codex 剩余（%）",100],["lowCNY","DeepSeek 余额（元）",1e9],["lowUSD","DeepSeek 余额（美元）",1e9]].map(([key,label,max]) =>
            h("label", { key, className: "sv-alert-option" }, label, h("input", { type: "number", min: 0, max, step: "any",
              defaultValue: prefs[key], onBlur: e => {
                const value = e.target.valueAsNumber;
                if (Number.isFinite(value) && value >= 0 && value <= max) patch({ [key]: value });
                else e.target.value = prefs[key];
              } }))),
          h("p", null, "运行时跟随当前额度来源，低于或等于阈值时提醒。低峰提醒按北京时间。")),
        h("form", { key: "address-" + role.id, className: "sv-dialogue-editor", onSubmit: e => {
          e.preventDefault();
          const value = e.currentTarget.elements.address.value.trim();
          const customAddresses = { ...prefs.customAddresses };
          if (value) customAddresses[role.id] = value;
          else delete customAddresses[role.id];
          try {
            localStorage.setItem(storage, JSON.stringify({ ...prefs, customAddresses }));
            patch({ customAddresses });
            setNotice({ id: role.id, type: "address", text: value ? "称呼已保存" : "已恢复默认称呼" });
          } catch { setNotice({ id: role.id, type: "address", text: "保存失败，请检查本地存储空间" }); }
        } }, h("label", null, "自定义称呼", h("input", { name: "address", maxLength: 20,
          defaultValue: override, placeholder: role.address })),
          h("button", { type: "submit" }, "保存称呼"), h("p", null, "留空并保存即可恢复默认称呼。"),
          notice?.id === role.id && notice.type === "address" && h("span", { role: "status" }, notice.text)),
        h("form", { key: role.id, className: "sv-dialogue-editor", onSubmit: e => {
          e.preventDefault();
          const text = e.currentTarget.elements.dialogue.value.trim();
          const customDialogue = { ...prefs.customDialogue };
          if (text) customDialogue[role.id] = text;
          else delete customDialogue[role.id];
          try {
            localStorage.setItem(storage, JSON.stringify({ ...prefs, customDialogue }));
            patch({ customDialogue });
            line.current = 0;
            setNotice({ id: role.id, type: "dialogue", text: text ? "台词已保存" : "已恢复默认台词" });
          } catch { setNotice({ id: role.id, type: "dialogue", text: "保存失败，请检查本地存储空间" }); }
        } }, h("label", null, role.name + " · 自定义悄悄话",
          h("textarea", { name: "dialogue", rows: 3, maxLength: 4000, defaultValue: customText,
            placeholder: "每行一句。可写 {称呼} 引用当前称呼。清空并保存可恢复默认台词。" })),
          h("button", { type: "submit" }, "保存台词"),
          notice?.id === role.id && notice.type === "dialogue" && h("span", { role: "status" }, notice.text)),
        h("fieldset", { className: "sv-rotation" }, h("legend", null, "伴侣与背景轮换"),
          ...[["rotateRole","随机切换伴侣","roleSeconds"],["rotateBackdrop","使用轮播图库","slideSeconds"]].map(([key,label,seconds]) =>
            h("div", { className: "sv-rotation-row", key },
              h("label", null, h("input", { type: "checkbox", checked: prefs[key], onChange: e => patch({ [key]: e.target.checked }) }), label),
              h("label", null, "间隔（秒）", h("input", { type: "number", min: 5, max: 86400, step: 1,
                "aria-label": label + "间隔（秒）", defaultValue: prefs[seconds], onBlur: e => {
                  const n = e.target.valueAsNumber;
                  if (validSeconds(n)) patch({ [seconds]: n });
                  else { e.target.value = prefs[seconds]; setNotice({ type: "gallery", text: "间隔可填 5 到 86400 的整数秒" }); }
                } })))),
          h("p", null, "关闭图库轮播或图库为空时，使用当前伴侣的额度背景。"),
          h("label", { className: "sv-upload" }, "添加轮播图片", h("input", { type: "file", "aria-label": "添加轮播图片",
            multiple: true, disabled: galleryBusy, accept: "image/png,image/jpeg,image/webp", onChange: e => {
              const files = [...e.target.files]; e.target.value = ""; void editGallery(files);
            } })),
          h("div", { className: "sv-slide-grid" }, slides.map((id, index) => h(SlideThumb, { key: id, id, index, remove: key => editGallery([], key) }))),
          notice?.type === "gallery" && h("span", { role: "status" }, notice.text)),
        imageSettings("background", "额度背景", "image/png,image/jpeg,image/webp", roleBackdrop,
          roleBackdrop !== defaultArt, "PNG、JPEG 或 WebP，按原比例显示。"),
        imageSettings("portrait", "待机立绘", "image/png,image/webp", portrait, !!customPortrait,
          "透明 PNG 或 WebP，自动按可见范围贴边。"))));
}
const name = "snowbreak-vow";
const inject = ["slots", "connection"];
function apply(ctx) {
  ctx.effect(() => {
    const stylesheet = document.createElement("style");
    stylesheet.textContent = STYLE;
    document.head.append(stylesheet);
    return () => stylesheet.remove();
  }, "snowbreak-vow: styles");
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({
    name: "shell.overlay", id: "snowbreak-vow", order: 50,
    inject: () => ({ rpc: ctx.get("connection").rpc }),
  }, Widget));
}
module.exports = { name, inject, apply };

return module.exports;
}});
