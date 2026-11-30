// After a period start is marked, Pomi assumes the days that follow are period
// days too, for as long as your own history says your periods last. The
// assumption only reaches days that have arrived, and a day you clear stays
// cleared.
import { base44 } from "@/api/base44Client";
import { computeCycleStats } from "@/lib/cycle";
import { toDayKey } from "@/lib/periodLogs";

const DAY = 86400000;

const parseDayKey = (value) => {
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(year, month - 1, day);
};

// yyyy-MM-dd keys of the days assumed to be period days right now.
export function getAssumedPeriodDays(logs, skipped = [], today = new Date()) {
  if (!logs?.length) return [];

  const { sorted, avgPeriod } = computeCycleStats(logs);
  const latest = sorted[sorted.length - 1];
  const start = parseDayKey(toDayKey(latest.start_date));
  const runEnd = parseDayKey(toDayKey(latest.end_date || latest.start_date));

  // The last day the average period would reach.
  const assumedLast = new Date(start);
  assumedLast.setDate(assumedLast.getDate() + avgPeriod - 1);

  const cleared = new Set(skipped);
  const todayKey = toDayKey(today);
  const keys = [];

  // The assumed days begin the day after the days already logged.
  const firstAssumed = new Date(runEnd);
  firstAssumed.setDate(firstAssumed.getDate() + 1);

  for (
    let day = firstAssumed;
    day <= assumedLast && toDayKey(day) <= todayKey;
    day.setDate(day.getDate() + 1)
  ) {
    const key = toDayKey(day);
    if (!cleared.has(key)) keys.push(key);
  }

  return keys;
}

// The days the user cleared, kept on their account.
export async function loadPeriodSkips() {
  const me = await base44.auth.me();
  return me?.period_skips || [];
}

// Clearing an assumed day, or marking one again, is remembered so the
// assumption never comes back on its own.
export async function setPeriodSkip(key, skip) {
  const current = await loadPeriodSkips();
  const cutoff = toDayKey(new Date(Date.now() - 120 * DAY));
  const next = (
    skip ? [...new Set([...current, key])] : current.filter((day) => day !== key)
  )
    .filter((day) => day >= cutoff)
    .sort();
  await base44.auth.updateMe({ period_skips: next });
  return next;
}