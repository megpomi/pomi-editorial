import React from "react";
import Pomegranate from "@/components/alm/Pomegranate";

// The banner every signed-in page opens with, scaled down for the tour plates:
// the mark, the wordmark, then the double rule.
export default function MockBrand() {
  return (
    <div className="mb-3">
      <span className="flex items-center gap-1.5">
        <Pomegranate size={18} />
        <span className="font-heading text-[16px] italic leading-none text-primary">
          Pomi
        </span>
      </span>
      <div className="mt-2 h-[3px] border-y border-foreground" />
    </div>
  );
}