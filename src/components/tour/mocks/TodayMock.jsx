import React from "react";
import { Eyebrow, Rule } from "@/components/alm/Primitives";

const STATS = [
  ["Flow", "None"],
  ["Mood", "Good"],
  ["Sleep", "82"],
];

const LOGGED = ["Caffeine", "Light exercise", "Plenty of water"];

export default function TodayMock() {
  return (
    <div>
      <Eyebrow>Monday 30 November</Eyebrow>
      <p className="mt-1 font-heading text-[21px] leading-tight">
        <span className="italic text-primary">Day 14</span> · Follicular
      </p>

      <Rule className="my-3" />

      <dl className="grid grid-cols-3 gap-2">
        {STATS.map(([label, value]) => (
          <div key={label}>
            <dt className="eyebrow text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-heading text-[15px]">{value}</dd>
          </div>
        ))}
      </dl>

      <Rule className="my-3" />

      <div className="flex flex-wrap gap-1.5">
        {LOGGED.map((item) => (
          <span
            key={item}
            className="rounded-[3px] border border-primary bg-primary px-2 py-1 text-[11px] text-primary-foreground"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-3 rounded-[3px] bg-pomegranate-800 p-3">
        <p className="eyebrow text-pomegranate-200">Journal prompt</p>
        <p className="mt-1 font-heading text-[14px] leading-snug text-pomegranate-50">
          What gave you energy today?
        </p>
      </div>

      <p className="mt-3 text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
        Pot so far · $0.42
      </p>
    </div>
  );
}