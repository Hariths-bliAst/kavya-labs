"use client";

import { ArrowRight, Plug, Rocket, SlidersHorizontal } from "lucide-react";
import { scrollToEarlyAccess } from "@/components/Navbar";
import { howItWorksSection } from "@/data/landingData";

const STEP_ICONS = {
  Plug,
  SlidersHorizontal,
  Rocket,
};

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-slate-200/80 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600">
            {howItWorksSection.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {howItWorksSection.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {howItWorksSection.subtitle}
          </p>
        </div>

        {/* 3-Step Progression */}
        <div className="relative mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {howItWorksSection.steps.map((step) => {
            const Icon = STEP_ICONS[step.icon] || Rocket;
            return (
              <div
                key={step.number}
                className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-indigo-600">
                    {step.number}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                    {step.badge}
                  </span>
                </div>

                <div className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* High-Contrast Bottom CTA Banner */}
        <div
          id={howItWorksSection.ctaBanner.id}
          className="mt-16 scroll-mt-24 overflow-hidden rounded-2xl bg-slate-950 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-14"
        >
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                {howItWorksSection.ctaBanner.eyebrow}
              </p>
              <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {howItWorksSection.ctaBanner.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {howItWorksSection.ctaBanner.description}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <button
                type="button"
                onClick={scrollToEarlyAccess}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                <span>{howItWorksSection.ctaBanner.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                {howItWorksSection.ctaBanner.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
