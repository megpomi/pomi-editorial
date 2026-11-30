import React from "react";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import MockBrand from "@/components/tour/MockBrand";

// Illustrative headlines only: the real digest is written daily for the causes
// each reader follows.
const STORIES = [
  {
    cause: "Research",
    title: "A new study on how symptoms are recorded",
    source: "Research institute · today",
  },
  {
    cause: "Access to care",
    title: "What a shorter waiting list would change",
    source: "Health desk · yesterday",
  },
  {
    cause: "Wellbeing",
    title: "Why sleep gets harder in the second half of the cycle",
    source: "Science weekly · yesterday",
  },
];

export default function NewsMock() {
  return (
    <div>
      <MockBrand />
      <Eyebrow>Your digest</Eyebrow>
      <p className="mt-1 font-heading text-[18px] leading-tight">
        Three stories, from your causes
      </p>

      <Rule className="my-3" />

      <ol className="space-y-3">
        {STORIES.map((story) => (
          <li key={story.title}>
            <p className="eyebrow text-primary">{story.cause}</p>
            <p className="mt-1 font-heading text-[14px] leading-snug">
              {story.title}
            </p>
            <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
              {story.source}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}