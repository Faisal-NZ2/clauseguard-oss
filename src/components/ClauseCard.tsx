"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { RedFlag, RiskSeverity } from "@/lib/types";

const SEVERITY_STYLES: Record<
  RiskSeverity,
  { badge: string; dot: string; label: string }
> = {
  High: {
    badge:
      "border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A]/40 dark:text-[#FCA5A5]",
    dot: "bg-[#991B1B] dark:bg-[#F87171]",
    label: "High Risk",
  },
  Medium: {
    badge:
      "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E] dark:border-[#78350F] dark:bg-[#451A03]/40 dark:text-[#FCD34D]",
    dot: "bg-[#92400E] dark:bg-[#FBBF24]",
    label: "Medium Risk",
  },
  Low: {
    badge:
      "border-[#BBF7D0] bg-[#F0FDF4] text-[#166534] dark:border-[#14532D] dark:bg-[#052E16]/40 dark:text-[#86EFAC]",
    dot: "bg-[#166534] dark:bg-[#4ADE80]",
    label: "Low Risk",
  },
};

export function ClauseCard({ flag }: { flag: RedFlag }) {
  const [copied, setCopied] = useState(false);
  const style = SEVERITY_STYLES[flag.severity];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(flag.counterClause);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked in non-secure context
    }
  };

  return (
    <article className="rounded-xl border border-[#E4E4E7] bg-white p-5 sm:p-6 dark:border-[#27272A] dark:bg-[#18181B]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif text-lg font-medium text-[#18181B] dark:text-[#F4F4F5]">
          {flag.title}
        </h3>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.badge}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
          {style.label}
        </span>
      </div>

      <div className="mt-4 space-y-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
            Original Clause
          </p>
          <blockquote className="mt-1.5 rounded-r-lg border-l-2 border-[#334155] bg-[#F4F3EE] px-4 py-3 text-sm italic leading-relaxed text-[#27272A] dark:border-[#71717A] dark:bg-[#202024] dark:text-[#E4E4E7]">
            &ldquo;{flag.originalClause}&rdquo;
          </blockquote>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
            Why It&apos;s Risky
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
            {flag.whyRisky}
          </p>
        </div>

        <div className="rounded-lg border border-[#E4E4E7] bg-[#FAF9F6] p-4 dark:border-[#27272A] dark:bg-[#111113]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
              Suggested Counter-Clause
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-white px-2.5 py-1 text-xs font-medium text-[#18181B] transition-colors hover:bg-[#F4F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#F4F4F5] dark:hover:bg-[#202024] dark:focus-visible:ring-[#A1A1AA]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#166534] dark:text-[#4ADE80]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Clause
                </>
              )}
            </button>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#18181B] dark:text-[#F4F4F5]">
            {flag.counterClause}
          </p>
        </div>
      </div>
    </article>
  );
}
