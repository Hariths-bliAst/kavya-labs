"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Loader2,
  RotateCcw,
  Sparkles,
  Terminal,
} from "lucide-react";
import { hero } from "@/data/landingData";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Hero() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [activeWorkflowId, setActiveWorkflowId] = useState(
    hero.workflowShowcase.workflows[0].id
  );

  const timerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const activeWorkflow =
    hero.workflowShowcase.workflows.find(
      (wf) => wf.id === activeWorkflowId
    ) || hero.workflowShowcase.workflows[0];

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setStatus("error");
      setErrorMessage(hero.waitlist.errors.empty);
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setStatus("error");
      setErrorMessage(hero.waitlist.errors.invalid);
      return;
    }

    setErrorMessage("");
    setStatus("loading");

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setSubmittedEmail(trimmed);
      setStatus("success");
      setEmail("");
    }, 650);
  };

  const handleReset = () => {
    setStatus("idle");
    setErrorMessage("");
    setSubmittedEmail("");
    setEmail("");
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-950 text-white"
    >
      {/* Ambient backdrop glow and subtle grid */}
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Positioning & Early-Access Capture */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1.5 text-[11px] font-medium leading-snug text-indigo-200 sm:px-3.5 sm:text-xs">
              <Sparkles
                className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <span>{hero.badge}</span>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {hero.subheadline}
            </p>

            {/* Waitlist Capture Form */}
            <div id="early-access" className="mt-8 max-w-xl scroll-mt-24">
              {status === "success" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 sm:p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-emerald-100">
                        {hero.waitlist.successMessage}
                      </p>
                      <p className="mt-1 truncate font-mono text-xs text-emerald-300/90">
                        Queued: {submittedEmail}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{hero.waitlist.resetLabel}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <label
                    htmlFor="early-access-email"
                    className="sr-only"
                  >
                    {hero.waitlist.inputLabel}
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      ref={inputRef}
                      id="early-access-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (status === "error") {
                          setStatus("idle");
                          setErrorMessage("");
                        }
                      }}
                      placeholder={hero.waitlist.placeholder}
                      aria-invalid={status === "error"}
                      aria-describedby={
                        status === "error" ? "early-access-error" : undefined
                      }
                      disabled={status === "loading"}
                      className={`h-12 w-full shrink-0 rounded-xl border bg-slate-900/90 px-4 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 sm:flex-1 ${
                        status === "error"
                          ? "border-rose-500/70 focus:ring-rose-500/40"
                          : "border-white/15 focus:border-indigo-400 focus:ring-indigo-500/40"
                      }`}
                    />
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>{hero.waitlist.loadingLabel}</span>
                        </>
                      ) : (
                        <>
                          <span>{hero.waitlist.submitLabel}</span>
                          <ArrowRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>
                  </div>

                  {status === "error" && errorMessage && (
                    <p
                      id="early-access-error"
                      role="alert"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-400"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errorMessage}</span>
                    </p>
                  )}

                  <p className="mt-2.5 text-xs text-slate-400">
                    {hero.waitlist.helperNote}
                  </p>
                </form>
              )}
            </div>

            {/* Trust Stats */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <dt className="text-[11px] font-medium text-slate-400 sm:text-xs">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-mono text-base font-semibold text-white sm:text-lg">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Interactive Kavya Engine Workflow Preview */}
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900/90 shadow-2xl shadow-indigo-950/50 backdrop-blur-sm">
              {/* Mockup Header Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-900 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-rose-400/80"
                    aria-hidden="true"
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-amber-400/80"
                    aria-hidden="true"
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-emerald-400/80"
                    aria-hidden="true"
                  />
                  <span className="ml-1.5 font-mono text-xs text-slate-300">
                    {hero.workflowShowcase.windowTitle}
                  </span>
                </div>
                <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                  {hero.workflowShowcase.regionTag}
                </span>
              </div>

              {/* Interactive Workflow Tab Switcher */}
              <div
                role="tablist"
                aria-label="Sample AI workflows"
                className="flex flex-wrap gap-1.5 border-b border-white/10 bg-slate-950/60 px-4 py-2.5"
              >
                {hero.workflowShowcase.workflows.map((wf) => {
                  const isActive = wf.id === activeWorkflow.id;
                  return (
                    <button
                      key={wf.id}
                      type="button"
                      role="tab"
                      id={`tab-${wf.id}`}
                      aria-selected={isActive}
                      aria-controls={`panel-${wf.id}`}
                      onClick={() => setActiveWorkflowId(wf.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                        isActive
                          ? "bg-indigo-500 text-white shadow-sm"
                          : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {wf.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Workflow Output Panel */}
              <div
                role="tabpanel"
                id={`panel-${activeWorkflow.id}`}
                aria-labelledby={`tab-${activeWorkflow.id}`}
                className="space-y-4 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                    <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    Input Query
                  </span>
                  <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                    {activeWorkflow.sourceTag}
                  </span>
                </div>

                <div className="rounded-xl border border-white/10 bg-slate-950/80 p-3.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {activeWorkflow.prompt}
                </div>

                {/* Grounding Pipeline Pills */}
                <div className="flex flex-wrap gap-2">
                  {activeWorkflow.pipelineSteps.map((step) => (
                    <span
                      key={step}
                      className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-1 font-mono text-[11px] text-emerald-300"
                    >
                      <CheckCircle2
                        className="h-3 w-3 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </span>
                  ))}
                </div>

                {/* Grounded Response */}
                <div className="rounded-xl border border-indigo-500/25 bg-indigo-950/30 p-3.5 sm:p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-300">
                      Grounded Response
                    </span>
                    <span className="font-mono text-[11px] text-emerald-300">
                      {activeWorkflow.metrics.confidence}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-100 sm:text-sm">
                    {activeWorkflow.response}
                  </p>

                  {/* Citations */}
                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {activeWorkflow.citations.map((doc) => (
                      <span
                        key={doc}
                        className="inline-flex max-w-full items-center gap-1 rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        <FileText
                          className="h-3 w-3 shrink-0 text-indigo-300"
                          aria-hidden="true"
                        />
                        <span className="truncate">{doc}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Telemetry Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-slate-400">
                  <span>
                    Latency:{" "}
                    <strong className="text-emerald-300">
                      {activeWorkflow.metrics.latency}
                    </strong>
                  </span>
                  <span>
                    Sources:{" "}
                    <strong className="text-slate-200">
                      {activeWorkflow.metrics.sourcesCount}
                    </strong>
                  </span>
                  <span className="text-indigo-300">Audit ID: #kl-9841a</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
