import React, { useEffect, useMemo, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import CalendarDay from "@/components/calendar/CalendarDay";
import LoggedDayDetails from "@/components/calendar/LoggedDayDetails";
import { getCycleDay } from "@/lib/cycle";
import {
  getFertileWindow,
  getPositiveOvulationTestDate,
} from "@/lib/fertility";
import { addPeriodDays, deletePeriodDays } from "@/lib/periodLogs";
import {
  getAssumedPeriodDays,
  loadPeriodSkips,
  periodDaysToAdd,
  setPeriodSkip,
} from "@/lib/assumedPeriodDays";

// yyyy-MM-dd, built from local parts so days never shift by a timezone offset.
const dayKey = (value) => {
  const d = new Date(value);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};

// A stored yyyy-MM-dd day, rebuilt from local parts so it lands on the right
// square in every timezone.
const parseDayKey = (value) => {
  const [year, month, day] = String(value).split("-").map(Number);
  return new Date(year, month - 1, day);
};

// Every calendar day a log covers: start_date through end_date (a single day when open).
const expandLog = (log) => {
  const days = [];
  const end = new Date(log.end_date || log.start_date);
  for (let d = new Date(log.start_date); d <= end; d.setDate(d.getDate() + 1)) {
    days.push(new Date(d));
  }
  return days;
};

// The month calendar with a dot on every day that has data, plus the details of
// the day you tap. `title`/`action` fill an optional header row.
export default function CalendarPanel({
  logs,
  dailyLogs = [],
  loading,
  showJournal = false,
  showCycle = true,
  showFertility = false,
  title,
  action,
  onChanged,
}) {
  const [selected, setSelected] = useState(new Date());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  // Days toggled but not yet confirmed by the server: true marks a day as a
  // period day, false clears it. The calendar paints these straight away so the
  // colour lands under the thumb instead of after the round trip.
  const [pending, setPending] = useState({});
  // Days the user cleared from the assumed period days.
  const [skipped, setSkipped] = useState([]);

  useEffect(() => {
    let active = true;
    loadPeriodSkips()
      .then((days) => active && setSkipped(days))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const loggedDays = useMemo(() => logs.flatMap(expandLog), [logs]);

  // The days after the latest period start that Pomi assumes are still period
  // days, from the average length of the user's own periods.
  const assumedDays = useMemo(
    () => (showCycle ? getAssumedPeriodDays(logs, skipped) : []),
    [logs, skipped, showCycle]
  );
  const assumedDates = useMemo(
    () => assumedDays.map(parseDayKey),
    [assumedDays]
  );
  const assumedKeys = useMemo(() => new Set(assumedDays), [assumedDays]);

  // The stored period days with the pending changes laid over them.
  const periodDays = useMemo(() => {
    const cleared = new Set(
      Object.keys(pending).filter((key) => pending[key] === false)
    );
    const days = loggedDays.filter((day) => !cleared.has(dayKey(day)));
    assumedDates.forEach((day) => {
      if (!cleared.has(dayKey(day))) days.push(day);
    });
    Object.keys(pending).forEach((key) => {
      if (pending[key] === true) days.push(parseDayKey(key));
    });
    return days;
  }, [loggedDays, assumedDates, pending]);

  // Every day the daily check-in saved something on. Without cycle tracking
  // there is no period to mark, so the day itself carries the pomegranate dot.
  const checkedInDays = useMemo(
    () => dailyLogs.map((entry) => parseDayKey(entry.date)),
    [dailyLogs]
  );

  // Days the daily check-in recorded a symptom on, so a day that isn't part of
  // a period can still be spotted and opened.
  const symptomDays = useMemo(
    () =>
      dailyLogs
        .filter((entry) => entry.symptoms?.length > 0)
        .map((entry) => parseDayKey(entry.date)),
    [dailyLogs]
  );

  // Days with a journal entry, for people tracking general wellbeing.
  const journalDays = useMemo(
    () =>
      showJournal
        ? dailyLogs
            .filter(
              (entry) =>
                entry.journal_response?.trim() || entry.journal_voice_note
            )
            .map((entry) => parseDayKey(entry.date))
        : [],
    [dailyLogs, showJournal]
  );

  const selectedLog = useMemo(() => {
    if (!selected) return null;
    const key = dayKey(selected);
    return (
      logs.find((l) => {
        const start = dayKey(l.start_date);
        const end = dayKey(l.end_date || l.start_date);
        return key >= start && key <= end;
      }) || null
    );
  }, [logs, selected]);

  const selectedDailyLog = useMemo(
    () =>
      (selected && dailyLogs.find((entry) => entry.date === dayKey(selected))) ||
      null,
    [dailyLogs, selected]
  );

  const cycleDay = useMemo(
    () => (selected ? getCycleDay(logs, selected) : null),
    [logs, selected]
  );

  // The predicted fertile window is drawn on the month while conception is
  // being tracked: shaded days, ringed on the expected ovulation day.
  const fertility = useMemo(
    () =>
      showFertility && logs.length
        ? getFertileWindow(logs, {
            positiveTestDate: getPositiveOvulationTestDate(dailyLogs),
          })
        : null,
    [logs, dailyLogs, showFertility]
  );

  const fertileDays = useMemo(() => {
    if (!fertility) return [];
    const days = [];
    for (
      let day = new Date(fertility.fertileStart);
      day <= fertility.fertileEnd;
      day.setDate(day.getDate() + 1)
    ) {
      days.push(new Date(day));
    }
    return days;
  }, [fertility]);

  // Marks the selected day as a period day, or clears it when it already is one.
  const togglePeriodDay = async () => {
    if (!selected || saving) return;
    const key = dayKey(selected);
    // A day Pomi assumed is a period day too, so tapping it clears the day.
    const assumed = assumedKeys.has(key);
    const marking = !selectedLog && !assumed;
    setSaving(true);
    setError("");
    // Paint the change before the request leaves.
    setPending((current) => ({ ...current, [key]: marking }));
    try {
      if (selectedLog) await deletePeriodDays(logs, [key]);
      else if (assumed) setSkipped(await setPeriodSkip(key, true));
      else {
        await addPeriodDays(logs, periodDaysToAdd(logs, skipped, key));
        if (skipped.includes(key)) setSkipped(await setPeriodSkip(key, false));
      }
      if (onChanged) await onChanged();
    } catch (e) {
      setError(e?.message || "Couldn't update this day. Please try again.");
    } finally {
      // Either the stored days now say the same thing, or the change failed and
      // the stored days are the truth again.
      setPending((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
      setSaving(false);
    }
  };

  return (
    <div>
      {(title || action) && (
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
          {title && (
            <h3 className="font-heading text-[18px] leading-none">{title}</h3>
          )}
          {action}
        </div>
      )}

      <div className="border-y border-border py-2">
        <Calendar
          mode="single"
          selected={selected}
          onSelect={(value) => value && setSelected(value)}
          modifiers={{
            logged: showCycle ? periodDays : checkedInDays,
            symptom: showCycle ? symptomDays : [],
            journal: journalDays,
            fertile: fertileDays,
            ovulation: fertility ? [fertility.ovulationDate] : [],
          }}
          components={{ DayContent: CalendarDay }}
          disabled={{ after: new Date() }}
          classNames={{
            months: "flex flex-col items-center",
            month: "w-full space-y-2",
            head_row: "flex w-full",
            head_cell:
              "flex-1 pb-2 text-[10px] font-normal uppercase tracking-[0.18em] text-muted-foreground",
            row: "flex w-full",
            cell: "relative flex-1 p-0 text-center text-sm",
            day: "inline-flex h-11 w-full items-center justify-center rounded-full p-0 font-heading text-[15px] font-normal hover:bg-secondary focus-visible:outline-none aria-selected:opacity-100",
            day_logged: "font-medium",
            day_selected:
              "bg-transparent text-foreground ring-1 ring-inset ring-muted-foreground/60 hover:bg-secondary focus:bg-transparent",
            day_today: "font-semibold underline underline-offset-4",
          }}
          className="w-full p-2"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-[1px] bg-pomegranate-600" />
          {showCycle ? "Period day" : "Logged day"}
        </span>
        {showCycle && (
          <span className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-muted-foreground/60" />
            Symptoms
          </span>
        )}
        {showFertility && fertility && (
          <>
            <span className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-[1px] bg-sky-300/20 ring-1 ring-inset ring-sky-500/40" />
              Fertile window
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-[1px] border-2 border-sky-500/40" />
              Ovulation
            </span>
          </>
        )}
        {showJournal && (
          <span className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-purple-800" />
            Journal entry
          </span>
        )}
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="h-32 animate-pulse border border-border bg-card" />
        ) : (
          <LoggedDayDetails
            date={selected}
            log={selectedLog}
            dailyLog={selectedDailyLog}
            journal={showJournal ? selectedDailyLog : null}
            cycleDay={cycleDay}
            isPeriodDay={
              selected && pending[dayKey(selected)] !== undefined
                ? pending[dayKey(selected)]
                : Boolean(selectedLog) ||
                  Boolean(selected && assumedKeys.has(dayKey(selected)))
            }
            isAssumed={
              Boolean(selected) && !selectedLog && assumedKeys.has(dayKey(selected))
            }
            onTogglePeriod={showCycle ? togglePeriodDay : undefined}
            periodSaving={saving}
            periodError={error}
          />
        )}
      </div>
    </div>
  );
}