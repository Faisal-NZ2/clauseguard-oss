"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Eye, EyeOff, KeyRound, Trash2, X } from "lucide-react";
import type { KeyStorageMode } from "@/lib/api-key";
import { DEFAULT_GEMINI_MODEL } from "@/lib/gemini";

interface ApiKeyModalProps {
  isOpen: boolean;
  initialKey: string;
  initialMode: KeyStorageMode;
  initialModel: string;
  onSave: (key: string, mode: KeyStorageMode, modelId: string) => void;
  onClear: () => void;
  onClose: () => void;
}

export function ApiKeyModal({
  isOpen,
  initialKey,
  initialMode,
  initialModel,
  onSave,
  onClear,
  onClose,
}: ApiKeyModalProps) {
  if (!isOpen) return null;

  return (
    <ApiKeyModalInner
      initialKey={initialKey}
      initialMode={initialMode}
      initialModel={initialModel}
      onSave={onSave}
      onClear={onClear}
      onClose={onClose}
    />
  );
}

function ApiKeyModalInner({
  initialKey,
  initialMode,
  initialModel,
  onSave,
  onClear,
  onClose,
}: {
  initialKey: string;
  initialMode: KeyStorageMode;
  initialModel: string;
  onSave: (key: string, mode: KeyStorageMode, modelId: string) => void;
  onClear: () => void;
  onClose: () => void;
}) {
  const [keyInput, setKeyInput] = useState(initialKey);
  const [mode, setMode] = useState<KeyStorageMode>(initialMode);
  const [modelInput, setModelInput] = useState(
    initialModel || DEFAULT_GEMINI_MODEL
  );
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(
      keyInput.trim(),
      mode,
      modelInput.trim() || DEFAULT_GEMINI_MODEL
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-[2px] dark:bg-black/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-key-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-[#E4E4E7] bg-white p-6 shadow-lg dark:border-[#27272A] dark:bg-[#18181B]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F4F3EE] text-[#18181B] dark:border-[#27272A] dark:bg-[#202024] dark:text-[#F4F4F5]">
              <KeyRound className="h-4 w-4" strokeWidth={1.6} />
            </div>
            <div>
              <h2
                id="api-key-modal-title"
                className="font-serif text-xl font-medium text-[#18181B] dark:text-[#F4F4F5]"
              >
                Configure Gemini API Key
              </h2>
              <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                Stored only in your browser. Sent directly to Google Gemini.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1.5 text-[#71717A] transition-colors hover:bg-[#F4F3EE] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:bg-[#202024] dark:hover:text-[#F4F4F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="gemini-api-key-input"
              className="block text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]"
            >
              GEMINI_API_KEY
            </label>
            <div className="relative mt-1.5">
              <input
                id="gemini-api-key-input"
                type={showKey ? "text" : "password"}
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="AIzaSy..."
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-lg border border-[#E4E4E7] bg-[#FAF9F6] py-2.5 pl-3 pr-10 font-mono text-sm text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#334155] focus:bg-white focus:outline-none dark:border-[#27272A] dark:bg-[#111113] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#71717A]"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                aria-label={showKey ? "Hide API key" : "Show API key"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#71717A] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]">
              Browser storage preference
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2.5">
              <label
                className={`flex cursor-pointer flex-col rounded-lg border p-3 transition-colors ${
                  mode === "local"
                    ? "border-[#18181B] bg-[#F4F3EE] dark:border-[#F4F4F5] dark:bg-[#202024]"
                    : "border-[#E4E4E7] bg-white hover:bg-[#FAF9F6] dark:border-[#27272A] dark:bg-[#111113] dark:hover:bg-[#202024]/60"
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="storageMode"
                    value="local"
                    checked={mode === "local"}
                    onChange={() => setMode("local")}
                    className="accent-[#18181B] dark:accent-[#F4F4F5]"
                  />
                  <span className="text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]">
                    localStorage
                  </span>
                </div>
                <span className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  Remember on this device across reloads.
                </span>
              </label>

              <label
                className={`flex cursor-pointer flex-col rounded-lg border p-3 transition-colors ${
                  mode === "session"
                    ? "border-[#18181B] bg-[#F4F3EE] dark:border-[#F4F4F5] dark:bg-[#202024]"
                    : "border-[#E4E4E7] bg-white hover:bg-[#FAF9F6] dark:border-[#27272A] dark:bg-[#111113] dark:hover:bg-[#202024]/60"
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="storageMode"
                    value="session"
                    checked={mode === "session"}
                    onChange={() => setMode("session")}
                    className="accent-[#18181B] dark:accent-[#F4F4F5]"
                  />
                  <span className="text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]">
                    sessionStorage
                  </span>
                </div>
                <span className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  Auto-cleared when you close this tab.
                </span>
              </label>
            </div>
          </fieldset>

          <div className="rounded-lg border border-[#E4E4E7] bg-[#FAF9F6] p-3.5 text-xs leading-relaxed text-[#52525B] dark:border-[#27272A] dark:bg-[#111113] dark:text-[#A1A1AA]">
            <p className="font-medium text-[#18181B] dark:text-[#F4F4F5]">
              How to get a free Gemini API key:
            </p>
            <ol className="mt-1 list-decimal space-y-0.5 pl-4">
              <li>
                Open{" "}
                <a
                  href="https://aistudio.google.com/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#18181B] underline underline-offset-2 hover:text-[#334155] dark:text-[#F4F4F5] dark:hover:text-[#D4D4D8]"
                >
                  Google AI Studio
                  <ExternalLink className="h-3 w-3" />
                </a>{" "}
                and sign in with your Google account.
              </li>
              <li>Click &ldquo;Create API key&rdquo; and copy the generated key.</li>
              <li>
                Paste it above. ClauseGuard uses{" "}
                <code className="font-mono">{DEFAULT_GEMINI_MODEL}</code>{" "}
                directly from your browser.
              </li>
            </ol>
          </div>

          <details className="rounded-lg border border-[#E4E4E7] bg-[#FAF9F6] px-3.5 py-2.5 text-xs dark:border-[#27272A] dark:bg-[#111113]">
            <summary className="cursor-pointer select-none font-medium text-[#52525B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]">
              Advanced: Model ID (default: {DEFAULT_GEMINI_MODEL})
            </summary>
            <div className="mt-2.5">
              <label
                htmlFor="gemini-model-input"
                className="block text-xs font-medium text-[#18181B] dark:text-[#F4F4F5]"
              >
                Model ID
              </label>
              <input
                id="gemini-model-input"
                type="text"
                value={modelInput}
                onChange={(e) => setModelInput(e.target.value)}
                placeholder={DEFAULT_GEMINI_MODEL}
                spellCheck={false}
                className="mt-1 w-full rounded-md border border-[#E4E4E7] bg-white px-2.5 py-1.5 font-mono text-xs text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#334155] focus:outline-none dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#71717A]"
              />
            </div>
          </details>

          <div className="flex items-center justify-between pt-1">
            {initialKey ? (
              <button
                type="button"
                onClick={() => {
                  onClear();
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#991B1B] transition-colors hover:bg-[#FEE2E2] dark:border-[#7F1D1D] dark:bg-[#450A0A]/40 dark:text-[#FCA5A5] dark:hover:bg-[#450A0A]/60"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove Key
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[#E4E4E7] bg-white px-4 py-2 text-sm font-medium text-[#52525B] transition-colors hover:bg-[#F4F3EE] hover:text-[#18181B] dark:border-[#27272A] dark:bg-[#111113] dark:text-[#A1A1AA] dark:hover:bg-[#202024] dark:hover:text-[#F4F4F5]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!keyInput.trim()}
                className="rounded-lg bg-[#18181B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#27272A] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#F4F4F5] dark:text-[#18181B] dark:hover:bg-[#E4E4E7]"
              >
                Save Key
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
