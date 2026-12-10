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
