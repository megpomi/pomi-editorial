import React from "react";
import { Eyebrow } from "@/components/alm/Primitives";

// One stop of the tour: what the screen is for, beside a drawing of it.
export default function TourSection({
  number,
  title,
  lede,
  points = [],
  flip = false,
  children,
}) {
  return (
    <section className="grid items-center gap-6 sm:grid-cols-2 sm:gap-8">
      <div className={flip ? "sm:order-2" : ""}>
        <Eyebrow className="mb-2 text-primary">
          {number} · {title}
        </Eyebrow>
        <h2 className="font-heading text-[22px] leading-tight sm:text-[25px]">
          {lede}
        </h2>
        <ul className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-muted-foreground">
          {points.map((point) => (
            <li key={point} className="flex items-baseline gap-3">
              <span className="mt-2 h-px w-3.5 shrink-0 bg-primary" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={flip ? "sm:order-1" : ""}>{children}</div>
    </section>
  );
}