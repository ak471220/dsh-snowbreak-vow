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
