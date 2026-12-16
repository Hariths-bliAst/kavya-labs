import {
  CheckCircle2,
  FileSearch,
  Layers,
  Lock,
  ScrollText,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { featuresSection, securitySection } from "@/data/landingData";

const ICON_MAP = {
  FileSearch,
  ShieldCheck,
  Zap,
  Layers,
  ScrollText,
  Lock,
};

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600">
            {featuresSection.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {featuresSection.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {featuresSection.subtitle}
          </p>
        </div>

        {/* 6-Card Features Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuresSection.items.map((item) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <article
                key={item.id}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-950/5"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600 transition group-hover:border-indigo-200 group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Security & Governance Anchor Panel */}
        <div
          id="security"
          className="mt-16 scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
                {securitySection.eyebrow}
              </p>
              <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {securitySection.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {securitySection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {securitySection.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-slate-200/80 bg-white p-4"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <h4 className="text-sm font-semibold text-slate-900">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
