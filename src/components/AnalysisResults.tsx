"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import type { ContractAnalysis, RiskSeverity } from "@/lib/types";
import { ClauseCard } from "./ClauseCard";
import { ExportButton } from "./ExportButton";

interface AnalysisResultsProps {
  analysis: ContractAnalysis;
  documentName: string;
  isSample?: boolean;
  onReset: () => void;
}

function getScoreTheme(score: number) {
  if (score >= 66) {
    return {
      stroke: "#991B1B",
      badge:
        "border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A]/40 dark:text-[#FCA5A5]",
    };
  }
  if (score >= 31) {
    return {
      stroke: "#92400E",
      badge:
        "border-[#FDE68A] bg-[#FFFBEB] text-[#92400E] dark:border-[#78350F] dark:bg-[#451A03]/40 dark:text-[#FCD34D]",
    };
  }
  return {
    stroke: "#166534",
    badge:
      "border-[#BBF7D0] bg-[#F0FDF4] text-[#166534] dark:border-[#14532D] dark:bg-[#052E16]/40 dark:text-[#86EFAC]",
  };
}

export function AnalysisResults({
  analysis,
  documentName,
  isSample = false,
  onReset,
}: AnalysisResultsProps) {
  const [filter, setFilter] = useState<"All" | RiskSeverity>("All");
  const theme = getScoreTheme(analysis.riskScore);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (analysis.riskScore / 100) * circumference;

  const counts = {
    All: analysis.redFlags.length,
    High: analysis.redFlags.filter((f) => f.severity === "High").length,
    Medium: analysis.redFlags.filter((f) => f.severity === "Medium").length,
    Low: analysis.redFlags.filter((f) => f.severity === "Low").length,
  };

  const visibleFlags =
    filter === "All"
      ? analysis.redFlags
      : analysis.redFlags.filter((f) => f.severity === filter);

  return (
    <section aria-label="Contract analysis results" className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-medium text-[#18181B] dark:text-[#F4F4F5]">
              Risk Assessment
            </h2>
            {isSample && (
              <span className="rounded-full border border-[#E4E4E7] bg-[#F4F3EE] px-2.5 py-0.5 text-xs font-medium text-[#52525B] dark:border-[#27272A] dark:bg-[#202024] dark:text-[#A1A1AA]">
                Sample Preview
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-[#52525B] dark:text-[#A1A1AA]">
            {documentName}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <ExportButton analysis={analysis} documentName={documentName} />
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#18181B] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] focus-visible:ring-offset-1 dark:bg-[#F4F4F5] dark:text-[#18181B] dark:hover:bg-[#E4E4E7] dark:focus-visible:ring-[#A1A1AA] dark:focus-visible:ring-offset-[#111113]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            New Scan
          </button>
        </div>
      </div>

      {/* Score + Executive Summary */}
      <div className="grid gap-5 md:grid-cols-[240px_1fr]">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#E4E4E7] bg-white p-6 text-center dark:border-[#27272A] dark:bg-[#18181B]">
          <div className="relative flex h-24 w-24 items-center justify-center">
            <svg
              className="h-24 w-24 -rotate-90"
              viewBox="0 0 96 96"
              aria-hidden="true"
            >
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="none"
                strokeWidth="7"
                className="stroke-[#E4E4E7] dark:stroke-[#27272A]"
              />
              <circle
                cx="48"
                cy="48"
                r={radius}
                fill="none"
                stroke={theme.stroke}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-500"
              />
            </svg>
            <span className="absolute font-mono text-2xl font-semibold tabular-nums text-[#18181B] dark:text-[#F4F4F5]">
              {analysis.riskScore}
            </span>
          </div>
          <span
            className={`mt-3 inline-flex rounded-full border px-3 py-0.5 text-xs font-medium ${theme.badge}`}
          >
            {analysis.riskLevel}
          </span>
          <p className="mt-2 text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Score out of 100
          </p>
        </div>

        <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 dark:border-[#27272A] dark:bg-[#18181B]">
          <h3 className="text-xs font-medium uppercase tracking-wider text-[#71717A] dark:text-[#A1A1AA]">
            Executive Summary
          </h3>
          <dl className="mt-4 space-y-3.5 text-sm">
            <div>
              <dt className="font-medium text-[#18181B] dark:text-[#F4F4F5]">
                Payment Terms
              </dt>
              <dd className="mt-0.5 leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {analysis.executiveSummary.paymentTerms}
              </dd>
            </div>
            <div className="border-t border-[#E4E4E7] pt-3 dark:border-[#27272A]">
              <dt className="font-medium text-[#18181B] dark:text-[#F4F4F5]">
                IP Ownership
              </dt>
              <dd className="mt-0.5 leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {analysis.executiveSummary.ipOwnership}
              </dd>
            </div>
            <div className="border-t border-[#E4E4E7] pt-3 dark:border-[#27272A]">
              <dt className="font-medium text-[#18181B] dark:text-[#F4F4F5]">
                Termination
              </dt>
              <dd className="mt-0.5 leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {analysis.executiveSummary.termination}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Red Flags Section */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-serif text-xl font-medium text-[#18181B] dark:text-[#F4F4F5]">
            Flagged Clauses ({counts.All})
          </h3>
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter by severity"
          >
            {(["All", "High", "Medium", "Low"] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFilter(level)}
                className={`rounded-lg border px-3 py-1 text-xs font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] dark:focus-visible:ring-[#A1A1AA] ${
                  filter === level
                    ? "border-[#18181B] bg-[#18181B] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#18181B]"
                    : "border-[#E4E4E7] bg-white text-[#52525B] hover:bg-[#F4F3EE] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA] dark:hover:bg-[#202024]"
                }`}
              >
                {level} ({counts[level]})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-4">
          {visibleFlags.length === 0 ? (
            <div className="rounded-xl border border-[#E4E4E7] bg-white p-8 text-center text-sm text-[#52525B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]">
              No clauses in this severity category.
            </div>
          ) : (
            visibleFlags.map((flag, idx) => (
              <ClauseCard key={`${flag.title}-${idx}`} flag={flag} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
