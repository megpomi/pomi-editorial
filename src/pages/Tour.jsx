import React from "react";
import { Link } from "react-router-dom";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import TourSection from "@/components/tour/TourSection";
import TourFrame from "@/components/tour/TourFrame";
import TodayMock from "@/components/tour/mocks/TodayMock";
import CalendarMock from "@/components/tour/mocks/CalendarMock";
import NewsMock from "@/components/tour/mocks/NewsMock";
import DonationsMock from "@/components/tour/mocks/DonationsMock";
import { Eyebrow, Rule } from "@/components/alm/Primitives";

// What Pomi looks like from the inside, for people who have not signed up yet.
// The plates are rebuilt in the app's own style, so nothing here shows a real
// person's log.
export default function Tour() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 sm:px-8 sm:py-12">
        <section>
          <Eyebrow className="mb-3 text-primary">The tour</Eyebrow>
          <h1 className="font-heading text-[30px] leading-[1.08] tracking-tight sm:text-[38px]">
            What Pomi looks like, screen by screen.
          </h1>
          <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-muted-foreground">
            Four screens do most of the work: today, your calendar, a daily news
            digest and your donations. Here is what each one holds and what it is
            for, so you can see the app before you make an account. Each screen
            below is shown with example entries.
          </p>
        </section>

        <Rule className="my-7" />

        <div className="space-y-10">
          <TourSection
            number="01"
            title="Today"
            lede="Your day, in one place."
            points={[
              "Opens on today's date with your cycle day and phase if you track a cycle, plus the estimated fertile window.",
              "One tap to log flow, mood, sleep, symptoms and the lifestyle boxes you care about, or to write a line in the journal.",
              "The causes your donations support close the page, so you can see where the day goes.",
            ]}
          >
            <TourFrame label="Today">
              <TodayMock />
            </TourFrame>
          </TourSection>

          <Rule />

          <TourSection
            number="02"
            title="Calendar"
            lede="Your history, at a glance."
            flip
            points={[
              "Every day you have logged, laid out by month, with period days marked, your fertile window shaded, the expected ovulation day ringed and predictions set apart.",
              "Tap any day to read or correct it, so a missed entry never becomes a wrong prediction.",
              "Cycle length, symptom patterns and period history build up quietly in the background, and you can import past periods from a screenshot.",
            ]}
          >
            <TourFrame label="Calendar">
              <CalendarMock />
            </TourFrame>
          </TourSection>

          <Rule />

          <TourSection
            number="03"
            title="In the News"
            lede="Research and reporting, without the doomscroll."
            points={[
              "A short digest of stories from the causes you chose, refreshed daily.",
              "Each story is labelled with its cause and links out to the original publisher.",
              "Written by Pomi, so it stays inside the app instead of sending you to an endless feed.",
            ]}
          >
            <TourFrame label="In the News">
              <NewsMock />
            </TourFrame>
          </TourSection>

          <Rule />

          <TourSection
            number="04"
            title="Your donations"
            lede="Where the money goes."
            flip
            points={[
              "A share of the revenue your activity generates is set aside in a personal pot.",
              "Your pot is split between the causes you picked, and you can change those at any time.",
              "Pomi shows the charities behind each cause, so you can read their work yourself.",
            ]}
          >
            <TourFrame label="Your donations">
              <DonationsMock />
            </TourFrame>
          </TourSection>
        </div>

        <Rule className="my-8" />

        <section className="border border-border bg-card p-6 text-center sm:p-8">
          <Eyebrow className="text-primary">If you're ready</Eyebrow>
          <h2 className="mt-2 font-heading text-[24px] leading-tight sm:text-[27px]">
            If you're ready then start with Pomi.
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
            Answer two short questions and sign up to see your personal dashboard.
            Free with ads, or ad-free with a subscription, and no card needed to
            begin.
          </p>
          <Link
            to="/?start=questionnaire"
            className="mt-6 inline-flex h-12 w-full max-w-xs items-center justify-center rounded-[3px] bg-primary px-6 font-heading text-[16px] tracking-wide text-primary-foreground transition-colors hover:bg-pomegranate-700"
          >
            Start with Pomi
          </Link>
          <p className="mt-4 text-[12px] text-muted-foreground">
            Prefer the detail first?{" "}
            <Link
              to="/about"
              className="font-heading text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
            >
              Read our mission
            </Link>
            .
          </p>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}