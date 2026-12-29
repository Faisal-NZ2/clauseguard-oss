"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { KeyRound } from "lucide-react";
import { AnalysisResults } from "@/components/AnalysisResults";
import { ApiKeyModal } from "@/components/ApiKeyModal";
import { ContractUploader } from "@/components/ContractUploader";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  clearApiKey,
  getStoredApiKey,
  getStoredModelId,
  saveApiKey,
  saveModelId,
  type KeyStorageMode,
} from "@/lib/api-key";
import {
  analyzeContractWithGemini,
  DEFAULT_GEMINI_MODEL,
} from "@/lib/gemini";
import {
  SAMPLE_ANALYSIS,
  SAMPLE_CONTRACT_NAME,
} from "@/lib/sample-contract";
import type { ContractAnalysis } from "@/lib/types";

export default function HomePage() {
  const [apiKey, setApiKey] = useState("");
  const [storageMode, setStorageMode] = useState<KeyStorageMode>("local");
  const [modelId, setModelId] = useState(DEFAULT_GEMINI_MODEL);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ContractAnalysis | null>(null);
  const [documentName, setDocumentName] = useState("");
  const [isSample, setIsSample] = useState(false);

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      const stored = getStoredApiKey();
      if (stored) {
        setApiKey(stored.key);
        setStorageMode(stored.mode);
      }
      const storedModel = getStoredModelId();
      if (storedModel) {
        setModelId(storedModel);
      }
    });
    return () => cancelAnimationFrame(handle);
  }, []);

  const handleSaveKey = (
    newKey: string,
    mode: KeyStorageMode,
    newModelId: string
  ) => {
    saveApiKey(newKey, mode);
    saveModelId(newModelId);
    setApiKey(newKey);
    setStorageMode(mode);
    setModelId(newModelId || DEFAULT_GEMINI_MODEL);
    setError(null);
  };

  const handleClearKey = () => {
    clearApiKey();
    setApiKey("");
  };

  const handleAnalyzeText = async (text: string, docName: string) => {
    setError(null);
    setIsAnalyzing(true);
    setIsSample(false);
    try {
      const result = await analyzeContractWithGemini(text, apiKey, modelId);
      setAnalysis(result);
      setDocumentName(docName);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to analyze contract."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTrySample = () => {
    setError(null);
    setIsSample(true);
    setDocumentName(SAMPLE_CONTRACT_NAME);
    setAnalysis(SAMPLE_ANALYSIS);
  };

  const handleReset = () => {
    setAnalysis(null);
    setDocumentName("");
    setIsSample(false);
    setError(null);
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b border-[#E4E4E7] bg-[#FAF9F6]/90 backdrop-blur-xs dark:border-[#27272A] dark:bg-[#111113]/90">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#18181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] focus-visible:ring-offset-2 rounded-md dark:text-[#F4F4F5] dark:focus-visible:ring-[#A1A1AA] dark:focus-visible:ring-offset-[#111113]"
          >
            <Image
              src="/logo.svg"
              alt="ClauseGuard OSS logo"
              width={28}
              height={28}
              className="h-7 w-7 rounded-md"
              priority
            />
            <span className="font-serif text-lg font-medium tracking-tight">
              ClauseGuard OSS
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsKeyModalOpen(true)}
              className="inline-flex h-8 items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-3 text-xs font-medium text-[#18181B] transition-colors hover:bg-[#F4F3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334155] focus-visible:ring-offset-1 dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#F4F4F5] dark:hover:bg-[#202024] dark:focus-visible:ring-[#A1A1AA] dark:focus-visible:ring-offset-[#111113]"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#52525B] dark:text-[#A1A1AA]" />
              <span>{apiKey ? "API Key Configured" : "Configure API Key"}</span>
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  apiKey
                    ? "bg-[#166534] dark:bg-[#4ADE80]"
                    : "bg-[#A1A1AA] dark:bg-[#52525B]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        {!analysis && (
          <div className="mb-8 max-w-2xl">
            <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-[#18181B] sm:text-4xl dark:text-[#F4F4F5]">
              Spot toxic contract clauses before you sign. Open-source &amp; 100% private.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Upload a freelance agreement or paste its text. PDFs are parsed locally in
              your browser and sent directly to Google Gemini using your own API key
              (BYOK)—no backend, no accounts, no stored contracts.
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A]/40 dark:text-[#FCA5A5]"
          >
            {error}
          </div>
        )}

        {analysis ? (
          <AnalysisResults
            analysis={analysis}
            documentName={documentName}
            isSample={isSample}
            onReset={handleReset}
          />
        ) : (
          <ContractUploader
            isAnalyzing={isAnalyzing}
            hasApiKey={Boolean(apiKey)}
            onAnalyzeText={handleAnalyzeText}
            onTrySample={handleTrySample}
            onOpenApiKeyModal={() => setIsKeyModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E4E4E7] bg-[#FAF9F6] dark:border-[#27272A] dark:bg-[#111113]">
        <div className="mx-auto flex max-w-4xl flex-col justify-between gap-2 px-4 py-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:px-6 dark:text-[#A1A1AA]">
          <p>
            ClauseGuard OSS provides AI-assisted insights for informational purposes only
            and does not constitute legal advice.
          </p>
          <p className="shrink-0">MIT License · 100% Client-Side BYOK</p>
        </div>
      </footer>

      <ApiKeyModal
        isOpen={isKeyModalOpen}
        initialKey={apiKey}
        initialMode={storageMode}
        initialModel={modelId}
        onSave={handleSaveKey}
        onClear={handleClearKey}
        onClose={() => setIsKeyModalOpen(false)}
      />
    </div>
  );
}
