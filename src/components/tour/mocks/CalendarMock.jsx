import React from "react";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import MockBrand from "@/components/tour/MockBrand";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];
const LOGGED = [3, 4, 5, 6, 7];
const PREDICTED = [30];
// The fertile window runs up to the expected ovulation day, drawn on the month
// the way the calendar draws it: shaded days, the ovulation day ringed.
const FERTILE = [12, 13, 14, 15, 16, 17];
const OVULATION = [17];
// November 2026 opens on a Sunday, so the first row starts one cell in.
const OFFSET = 6;

export default function CalendarMock() {
  const cells = Array.from({ length: OFFSET + 30 }, (_, i) =>
    i < OFFSET ? null : i - OFFSET + 1
  );

  const dayClass = (day) => {
    if (LOGGED.includes(day)) {
      return "bg-pomegranate-600 font-medium text-primary-foreground";
    }
    if (OVULATION.includes(day)) {
      return "bg-sky-300/20 border-2 border-sky-500/40 text-foreground";
    }
    if (FERTILE.includes(day)) return "bg-sky-300/20 text-foreground";
    if (PREDICTED.includes(day)) {
      return "border border-dashed border-pomegranate-400 text-pomegranate-700";
    }
    return "text-foreground/70";
  };

  return (
    <div>
      <MockBrand />
      <Eyebrow>November 2026</Eyebrow>
      <p className="mt-1 font-heading text-[18px] leading-tight">Your month</p>

      <Rule className="my-3" />

      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((day, index) => (
          <span
            key={`${day}-${index}`}
            className="pb-1 text-center text-[9px] uppercase tracking-[0.1em] text-muted-foreground"
          >
            {day}
          </span>
        ))}
        {cells.map((day, index) => {
          if (!day) return <span key={`blank-${index}`} />;
          return (
            <span
              key={day}
              className={`flex aspect-square items-center justify-center rounded-[2px] text-[11px] ${dayClass(day)}`}
            >
              {day}
            </span>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[1px] bg-pomegranate-600" />
          Logged
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[1px] bg-sky-300/40" />
          Fertile
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[1px] border-2 border-sky-500/50" />
          Ovulation
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[1px] border border-dashed border-pomegranate-400" />
          Predicted
        </span>
      </div>
    </div>
  );
}