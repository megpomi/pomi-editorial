import React from "react";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import MockBrand from "@/components/tour/MockBrand";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];
const LOGGED = [3, 4, 5, 6, 7];
const PREDICTED = [30];
// November 2026 opens on a Sunday, so the first row starts one cell in.
const OFFSET = 6;

export default function CalendarMock() {
  const cells = Array.from({ length: OFFSET + 30 }, (_, i) =>
    i < OFFSET ? null : i - OFFSET + 1
  );

  return (
    <div>
      <MockBrand />
      <Eyebrow>November 2026</Eyebrow>
      <p className="mt-1 font-heading text-[18px] leading-tight">
        Your month
      </p>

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
          const logged = LOGGED.includes(day);
          const predicted = PREDICTED.includes(day);
          return (
            <span
              key={day}
              className={`flex aspect-square items-center justify-center rounded-[2px] text-[11px] ${
                logged
                  ? "bg-primary font-semibold text-primary-foreground"
                  : predicted
                    ? "border border-dashed border-pomegranate-400 text-pomegranate-700"
                    : "text-foreground/70"
              }`}
            >
              {day}
            </span>
          );
        })}
      </div>

      <div className="mt-3 flex items-center gap-4 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[1px] bg-primary" />
          Logged
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[1px] border border-dashed border-pomegranate-400" />
          Predicted
        </span>
      </div>
    </div>
  );
}