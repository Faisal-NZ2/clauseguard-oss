"use client";

import { useRef, useState } from "react";
import { FileText, Loader2, ShieldCheck, Upload } from "lucide-react";
import { extractTextFromPdf } from "@/lib/pdf";

interface ContractUploaderProps {
  isAnalyzing: boolean;
  hasApiKey: boolean;
  onAnalyzeText: (text: string, documentName: string) => void;
  onTrySample: () => void;
  onOpenApiKeyModal: () => void;
}

export function ContractUploader({
  isAnalyzing,
  hasApiKey,
  onAnalyzeText,
  onTrySample,
  onOpenApiKeyModal,
}: ContractUploaderProps) {
  const [inputMode, setInputMode] = useState<"pdf" | "text">("pdf");
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const [contractText, setContractText] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setLocalError(null);
    setIsExtracting(true);
    try {
      const text = await extractTextFromPdf(file);
      setFileName(file.name);
      setContractText(text);
    } catch (err) {
      setLocalError(
        err instanceof Error ? err.message : "Failed to extract text from PDF."
      );
      setFileName("");
    } finally {
      setIsExtracting(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  };

  const handleAnalyzeClick = () => {
    setLocalError(null);
    if (!hasApiKey) {
      onOpenApiKeyModal();
      return;
    }
    if (!contractText.trim()) {
      setLocalError("Please upload a PDF or paste contract text first.");
      return;
    }
    onAnalyzeText(contractText, fileName || "Pasted Contract");
  };

  const busy = isExtracting || isAnalyzing;

  return (
    <section aria-label="Contract scanner input" className="w-full">
      <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 shadow-xs sm:p-8 dark:border-[#27272A] dark:bg-[#18181B]">
        {/* Mode Switcher + Sample Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] pb-4 dark:border-[#27272A]">
          <div
            role="tablist"
            aria-label="Input method"
            className="inline-flex rounded-lg border border-[#E4E4E7] bg-[#FAF9F6] p-0.5 dark:border-[#27272A] dark:bg-[#111113]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={inputMode === "pdf"}
              onClick={() => setInputMode("pdf")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] dark:focus-visible:ring-[#A1A1AA] ${
                inputMode === "pdf"
                  ? "bg-white text-[#18181B] shadow-2xs dark:bg-[#27272A] dark:text-[#F4F4F5]"
                  : "text-[#52525B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
              }`}
            >
              Upload PDF
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={inputMode === "text"}
              onClick={() => setInputMode("text")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] dark:focus-visible:ring-[#A1A1AA] ${
                inputMode === "text"
                  ? "bg-white text-[#18181B] shadow-2xs dark:bg-[#27272A] dark:text-[#F4F4F5]"
                  : "text-[#52525B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
              }`}
            >
              Or paste contract text
            </button>
          </div>

          <button
            type="button"
            onClick={onTrySample}
            disabled={busy}
            className="rounded-lg border border-[#E4E4E7] bg-[#F4F3EE] px-3.5 py-1.5 text-sm font-medium text-[#18181B] transition-colors hover:bg-[#E4E4E7]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] disabled:opacity-50 dark:border-[#27272A] dark:bg-[#202024] dark:text-[#F4F4F5] dark:hover:bg-[#27272A] dark:focus-visible:ring-[#A1A1AA]"
          >
            Try with a Sample Risky Contract
          </button>
        </div>

        {/* Upload or Textarea */}
        <div className="mt-5">
          {inputMode === "pdf" ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              role="button"
              tabIndex={0}
              aria-label="Upload contract PDF"
              className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-11 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] dark:focus-visible:ring-[#A1A1AA] ${
                isDragging
                  ? "border-[#18181B] bg-[#F4F3EE] dark:border-[#F4F4F5] dark:bg-[#202024]"
                  : "border-[#D4D4D8] bg-[#FAF9F6] hover:border-[#71717A] dark:border-[#3F3F46] dark:bg-[#111113] dark:hover:border-[#71717A]"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleFile(file);
                }}
              />
              {isExtracting ? (
                <>
                  <Loader2 className="h-7 w-7 animate-spin text-[#334155] dark:text-[#A1A1AA]" />
                  <p className="mt-3 text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]">
                    Extracting text locally in your browser...
                  </p>
                </>
              ) : fileName ? (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#18181B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#F4F4F5]">
                    <FileText className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <p className="mt-3 text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]">
                    {fileName}
                  </p>
                  <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    {contractText.length.toLocaleString()} characters extracted locally. Drop another PDF to replace.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#334155] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA]">
                    <Upload className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <p className="mt-3 text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]">
                    Drop your contract PDF here, or click to browse
                  </p>
                  <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    Parsed 100% locally via PDF.js (up to 15 MB)
                  </p>
                </>
              )}
            </div>
          ) : (
            <div>
              <label htmlFor="contract-textarea" className="sr-only">
                Paste contract text
              </label>
              <textarea
                id="contract-textarea"
                rows={9}
                value={contractText}
                onChange={(e) => {
                  setContractText(e.target.value);
                  if (!e.target.value) setFileName("");
                }}
                placeholder="Paste your Master Services Agreement, NDA, or freelance contract clauses here..."
                className="w-full rounded-xl border border-[#E4E4E7] bg-[#FAF9F6] p-4 font-sans text-sm leading-relaxed text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#334155] focus:bg-white focus:outline-none dark:border-[#27272A] dark:bg-[#111113] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#71717A] dark:focus:bg-[#18181B]"
              />
            </div>
          )}
        </div>

        {localError && (
          <p
            role="alert"
            className="mt-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A]/40 dark:text-[#FCA5A5]"
          >
            {localError}
          </p>
        )}

        {/* Footer Action Bar */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="inline-flex min-w-0 items-center gap-1.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-[#166534] dark:text-[#4ADE80]"
              strokeWidth={1.7}
            />
            <span className="truncate">
              100% Local &amp; Open Source — Your contract never touches our servers.
            </span>
          </p>

          <button
            type="button"
            onClick={handleAnalyzeClick}
            disabled={busy || (!contractText.trim() && hasApiKey)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#18181B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#F4F4F5] dark:text-[#18181B] dark:hover:bg-[#E4E4E7] dark:focus-visible:ring-[#A1A1AA] dark:focus-visible:ring-offset-[#18181B]"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing Clauses...
              </>
            ) : hasApiKey ? (
              "Analyze Contract"
            ) : (
              "Configure API Key to Analyze"
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
