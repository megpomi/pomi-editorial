import React from "react";
import { Link } from "react-router-dom";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import MissionContent from "@/components/mission/MissionContent";
import { Eyebrow } from "@/components/alm/Primitives";

export default function About() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 py-8 sm:py-12">
        <div className="px-5 sm:px-8">
          <MissionContent />
        </div>

        <p className="mt-8 px-5 text-center text-xs text-slate-400 sm:px-8">
          Pomi is an independent app. Your data is used to provide the app and to
          calculate donations, and nothing else.
        </p>

        <div className="mt-8 px-5 sm:px-8">
          <section className="border border-border bg-card p-6 text-center sm:p-8">
            <Eyebrow className="text-primary">If you're ready</Eyebrow>
            <h2 className="mt-2 font-heading text-[24px] leading-tight sm:text-[27px]">
              If you're ready then start with Pomi.
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
              Answer two short questions and sign up to see your personal
              dashboard. Free with ads, or ad-free with a subscription, and no card
              needed to begin.
            </p>
            <Link
              to="/?start=questionnaire"
              className="mt-6 inline-flex h-12 w-full max-w-xs items-center justify-center rounded-[3px] bg-primary px-6 font-heading text-[16px] tracking-wide text-primary-foreground transition-colors hover:bg-pomegranate-700"
            >
              Start with Pomi
            </Link>
            <p className="mt-4 text-[12px] text-muted-foreground">
              Want to see it first?{" "}
              <Link
                to="/tour"
                className="font-heading text-primary underline decoration-1 underline-offset-4 transition-colors hover:text-pomegranate-700"
              >
                Start the tour
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}