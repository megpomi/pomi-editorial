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

const daysBetween = (from, to) =>
  Math.round((parseDayKey(to) - parseDayKey(from)) / DAY);

// Two starts closer together than this belong to one period, the same boundary
// the cycle averages use.
const CYCLE_GAP = 10;

// yyyy-MM-dd keys of the days assumed to be period days right now.
export function getAssumedPeriodDays(logs, skipped = [], today = new Date()) {
  if (!logs?.length) return [];

  const { sorted } = computeCycleStats(logs);

  // The run that opened the current period. Extending a period can leave a
  // second run beside it, so the assumed days follow the first of those runs
  // rather than jumping to the newest one — the days already assumed stay.
  let opening = sorted[sorted.length - 1];
  for (let i = sorted.length - 2; i >= 0; i -= 1) {
    const gap = daysBetween(
      toDayKey(sorted[i].start_date),
      toDayKey(opening.start_date)
    );
    if (gap > CYCLE_GAP) break;
    opening = sorted[i];
  }

  // The average comes from the periods already behind the user: the period
  // running now is still being marked, so counting it would shorten it.
  const pastLengths = sorted
    .slice(0, sorted.indexOf(opening))
    .filter((log) => log.end_date)
    .map(
      (log) =>
        daysBetween(toDayKey(log.start_date), toDayKey(log.end_date)) + 1
    );
  const avgPeriod = pastLengths.length
    ? Math.round(
        pastLengths.reduce((total, length) => total + length, 0) /
          pastLengths.length
      )
    : 5;

  const start = parseDayKey(toDayKey(opening.start_date));

  // The last day the average period would reach.
  const assumedLast = new Date(start);
  assumedLast.setDate(assumedLast.getDate() + avgPeriod - 1);

  // A day already stored is a day the user marked, so it is never assumed.
  const logged = new Set();
  logs.forEach((log) => {
    const end = parseDayKey(toDayKey(log.end_date || log.start_date));
    for (
      let day = parseDayKey(toDayKey(log.start_date));
      day <= end;
      day.setDate(day.getDate() + 1)
    ) {
      logged.add(toDayKey(day));
    }
  });

  const cleared = new Set(skipped);
  const todayKey = toDayKey(today);
  const keys = [];

  for (
    let day = new Date(start);
    day <= assumedLast && toDayKey(day) <= todayKey;
    day.setDate(day.getDate() + 1)
  ) {
    const key = toDayKey(day);
    if (!logged.has(key) && !cleared.has(key)) keys.push(key);
  }

  return keys;
}

// The days to store when the user marks `date` as a period day: the days Pomi
// was already assuming for this period come with it, so extending a period
// keeps the days it had assumed instead of starting a second run beside them.
export function periodDaysToAdd(logs, skipped = [], date) {
  const assumed = getAssumedPeriodDays(logs, skipped).filter(
    (key) => key < date
  );
  if (!assumed.length) return [date];

  // Only a day that carries on from the assumed days joins them; a day chosen
  // well after them is a period of its own.
  if (daysBetween(assumed[assumed.length - 1], date) > 1) return [date];

  return [...assumed, date];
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