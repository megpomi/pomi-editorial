import React from "react";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import MockBrand from "@/components/tour/MockBrand";
import { CHARITY_OPTIONS } from "@/lib/charities";

// Three of the real causes, shown with the equal split Pomi actually uses.
const CAUSES = CHARITY_OPTIONS.slice(0, 3);
const share = `${Math.round(100 / CAUSES.length)}%`;

export default function DonationsMock() {
  return (
    // Fills the frame the way the real screens do: the page's own paper tone,
    // edge to edge, rather than a white card.
    <div className="-m-4 bg-background p-4 sm:-m-5 sm:p-5">
      <MockBrand />
      <Eyebrow>Your pot</Eyebrow>
      <p className="mt-1 font-heading text-[26px] leading-none">$1.84</p>
      <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
        A proportion of the revenue your activity generated.
      </p>

      <Rule className="my-3" />

      <ul className="space-y-2">
        {CAUSES.map((cause) => (
          <li
            key={cause.value}
            className="flex items-baseline justify-between gap-3 border-b border-border pb-2 last:border-0 last:pb-0"
          >
            <span className="font-heading text-[13px] leading-snug">
              {cause.label}
            </span>
            <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
              {share}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
        Distributed to partner charities periodically
      </p>
    </div>
  );
}