"use client";

import { Download } from "lucide-react";
import { analysisToMarkdown } from "@/lib/markdown";
import type { ContractAnalysis } from "@/lib/types";

interface ExportButtonProps {
  analysis: ContractAnalysis;
  documentName: string;
}

export function ExportButton({ analysis, documentName }: ExportButtonProps) {
  const handleDownload = () => {
    const md = analysisToMarkdown(analysis, documentName);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = documentName
      .replace(/\.[^/.]+$/, "")
      .replace(/[^a-z0-9-_]+/gi, "-")
      .toLowerCase();
    a.href = url;
    a.download = `${safeName || "contract"}-clauseguard-report.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2 text-sm font-medium text-[#18181B] transition-colors hover:bg-[#F4F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] focus-visible:ring-offset-1 dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#F4F4F5] dark:hover:bg-[#202024] dark:focus-visible:ring-[#A1A1AA] dark:focus-visible:ring-offset-[#111113]"
    >
      <Download className="h-4 w-4" strokeWidth={1.6} />
      Export Report (.md)
    </button>
  );
}
