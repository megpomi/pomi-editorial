import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, Rule } from "@/components/alm/Primitives";
import MissionPillars from "@/components/mission/MissionPillars";
import { CHARITY_OPTIONS } from "@/lib/charities";
import { DONATION_SHARE } from "@/lib/donations";

// The mission text, shared by the signed-in Mission page and the public
// "Our mission" page, so both always say the same thing.

const percent = `${Math.round(DONATION_SHARE * 100)}%`;

const STEPS = [
  {
    title: "Your activity generates revenue",
    body: `Pomi is free with ads, or ad-free with a subscription. Both earn the app revenue — every ad view and every subscription day counts.`,
  },
  {
    title: `${percent} of that revenue becomes your donation`,
    body: `We take ${percent} of the revenue your activity generates and put it into your personal donation pot. The rest keeps Pomi running.`,
  },
  {
    title: "Your pot is split between your causes",
    body: "Your pot is divided equally between the causes you chose in your profile. Distributions to our partner organisations are made periodically, and you can change your causes at any time.",
  },
];

export default function MissionContent() {
  return (
    <>
      <section>
        <Eyebrow className="mb-3 text-primary">Our mission</Eyebrow>
        <h1 className="font-heading text-[26px] leading-tight tracking-tight sm:text-[30px]">
          Tracking your cycle should give something back.
        </h1>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted-foreground">
          Health data is some of the most personal information there is, and it
          is usually collected for profit - Pomi's purpose is different. We've
          used similar apps and felt uncomfortable for years with the money going
          to sit in someone's bank account. Our founder wanted an inclusive
          women's health app, one that would generate donations to accelerate
          women's health research. Pomi's mission is to direct more funds to seven
          causes via the charities given below, chosen to help women as well as
          those similarly impacted.
        </p>

        <MissionPillars className="mt-6" />
      </section>

      <Rule className="my-6" />

      <section>
        <Eyebrow className="mb-4">What Pomi tracks</Eyebrow>
        <p className="text-[13.5px] leading-relaxed text-muted-foreground">
          You choose what you want to track when you sign up, and you can change
          it at any time from your profile. Cycle tracking covers period days,
          flow, predicted fertile windows and symptoms. Wellbeing tracking gives
          you a daily check-in, a journalling prompt and a place to note how you
          feel, with or without a cycle. Everything you log stays in one place, so
          you can look back over time and spot patterns. Here is exactly what that
          means in practice.
        </p>

        <div className="mt-6 space-y-6">
          <div>
            <h3 className="font-heading text-[17px] leading-snug">
              The data we actually save
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
              Only what you enter yourself: which days you bled and how heavy the
              flow was, the symptoms you tick, your mood, how you slept, any
              discharge, whether you had sex, and the lifestyle boxes you keep -
              alcohol, caffeine, light or intense exercise, water. If you use them,
              we also keep an ovulation test result, a basal body temperature, a
              free-text note, a written journal reflection or a voice note, plus
              any symptom or tracker you add yourself. Alongside that we hold the
              settings that make the app yours: the name you go by, the areas you
              asked to track, your chosen causes, your currency, and whether you
              want reminder emails or notifications.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-[17px] leading-snug">
              What we use it for
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
              To show your own history back to you, to work out the estimates on
              the calendar and the patterns you see over time, and to send a
              reminder only when you have asked for one. What funds your donation
              is how much you engaged with the app, never the content of what you
              wrote: a hard week and an easy one earn the same. Your entries are
              never sold, rented or shared with advertisers or data brokers, and
              Pomi runs no third-party analytics on what you enter.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-[17px] leading-snug">
              Your controls and deletion
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
              You can change or remove any day from the calendar, switch a
              tracking area off in your profile, and ask for a copy of everything
              you have logged. Deleting your account erases every cycle log, daily
              entry, journal note and custom tracker from the server, not just from
              your screen. Nobody else can read your entries: there is no sharing
              option and no public link to your data. On a shared device, log out
              when you are finished.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-[17px] leading-snug">
              Advertising arrangements
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
              Pomi is free with ads, or ad-free with a subscription, and both earn
              the revenue that funds donations. The ads on the free version come
              from Google AdSense, which may use its own cookies to decide what to
              show. You are asked to accept or decline those cookies when you first
              arrive, and you can change your answer at any time through Cookie
              settings in the footer. Google never receives your entries, symptoms
              or journal: the ads are chosen from the page you are on, not from
              what you logged.
            </p>
          </div>
        </div>

        <p className="mt-6 text-[13.5px] leading-relaxed text-muted-foreground">
          Pomi is not a medical device and does not provide medical advice.
          Predictions are estimates based on what you log, and they should never
          replace a conversation with a healthcare professional.
        </p>
      </section>

      <Rule className="my-6" />

      <section>
        <Eyebrow className="mb-4">How we donate</Eyebrow>
        <ol className="space-y-6">
          {STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="shrink-0 font-heading text-[20px] italic leading-none text-primary">
                {index + 1}.
              </span>
              <div className="min-w-0">
                <h3 className="font-heading text-[17px] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Rule className="my-7" />

      <section>
        <Eyebrow className="mb-4">The causes we support</Eyebrow>
        <p className="mb-5 text-[13.5px] leading-relaxed text-muted-foreground">
          Each cause is delivered through more than one charitable organisation.
          Here is what they do and links to find out more information.
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          {CHARITY_OPTIONS.flatMap((cause) =>
            cause.partners.map((partner) => {
              const Icon = cause.icon;
              return (
                <div
                  key={`${cause.value}-${partner.name}`}
                  className="flex flex-col border border-border bg-card p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-border bg-secondary text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading text-[16px] leading-snug">
                        {partner.name}
                      </h3>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        {cause.label}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                    {partner.blurb}
                  </p>
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 font-heading text-[13.5px] text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
                  >
                    Visit website
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              );
            })
          )}
        </div>
      </section>

      <Rule className="my-7" />

      <p className="text-[11.5px] leading-relaxed text-muted-foreground">
        Partner organisations and their websites are listed for information. Pomi
        is not affiliated with them beyond our donation distributions.
      </p>
    </>
  );
}