"use client";

import { useEffect, useState } from "react";
import { Mail, MapPin, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { brand, footer } from "@/data/landingData";

export default function Footer() {
  const [activeModalKey, setActiveModalKey] = useState(null);
  const activeModal = activeModalKey
    ? footer.legalModals[activeModalKey]
    : null;

  useEffect(() => {
    if (!activeModalKey) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveModalKey(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModalKey]);

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-slate-200 bg-white text-slate-600"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-block">
              <BrandLogo variant="dark" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              {brand.mission}
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-500">
              <p className="flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 shrink-0 text-indigo-600"
                  aria-hidden="true"
                />
                <span>{brand.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4 shrink-0 text-indigo-600"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${brand.email}`}
                  className="font-medium text-slate-700 transition hover:text-indigo-600"
                >
                  {brand.email}
                </a>
              </p>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                {footer.columns.product.heading}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {footer.columns.product.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition hover:text-indigo-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                {footer.columns.company.heading}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {footer.columns.company.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="transition hover:text-indigo-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                {footer.columns.legal.heading}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {footer.columns.legal.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => setActiveModalKey(link.modalKey)}
                      className="text-left transition hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {currentYear} Kavya Labs. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-400">
            {brand.tagline}
          </p>
        </div>
      </div>

      {/* Accessible Legal Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setActiveModalKey(null)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2
                  id="legal-modal-title"
                  className="text-lg font-bold text-slate-900"
                >
                  {activeModal.title}
                </h2>
                <p className="mt-0.5 font-mono text-xs text-slate-500">
                  {activeModal.lastUpdated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalKey(null)}
                aria-label={`Close ${activeModal.title}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {activeModal.sections.map((sec) => (
                <div key={sec.heading}>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {sec.heading}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setActiveModalKey(null)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
