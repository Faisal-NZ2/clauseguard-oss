import type { ContractAnalysis, RedFlag, RiskLevel, RiskSeverity } from "./types";

export const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

function getGeminiEndpoint(modelId: string): string {
  const cleanModel = modelId.trim() || DEFAULT_GEMINI_MODEL;
  return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cleanModel)}:generateContent`;
}

const MAX_CONTRACT_CHARS = 80_000;

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    riskScore: {
      type: "INTEGER",
      description: "Overall contract risk score from 1 (safest) to 100 (most toxic).",
    },
    riskLevel: {
      type: "STRING",
      enum: ["Safe", "Moderate", "High Risk"],
    },
    executiveSummary: {
      type: "OBJECT",
      properties: {
        paymentTerms: {
          type: "STRING",
          description: "Concise 1-sentence summary of payment timing, fees, and late penalties.",
        },
        ipOwnership: {
          type: "STRING",
          description: "Concise 1-sentence summary of intellectual property transfer and timing.",
        },
        termination: {
          type: "STRING",
          description: "Concise 1-sentence summary of termination notice, kill fees, and lock-in.",
        },
      },
      required: ["paymentTerms", "ipOwnership", "termination"],
    },
    redFlags: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          severity: {
            type: "STRING",
            enum: ["High", "Medium", "Low"],
          },
          title: {
            type: "STRING",
            description: "Short descriptive name for the clause issue (e.g., 'Net-90 Payment Delay').",
          },
          originalClause: {
            type: "STRING",
            description: "Exact verbatim quote from the contract text.",
          },
          whyRisky: {
            type: "STRING",
            description: "Plain-English explanation of why this hurts a freelancer.",
          },
          counterClause: {
            type: "STRING",
            description: "Balanced, ready-to-send replacement clause protecting the freelancer.",
          },
        },
        required: ["severity", "title", "originalClause", "whyRisky", "counterClause"],
      },
    },
  },
  required: ["riskScore", "riskLevel", "executiveSummary", "redFlags"],
};

const SYSTEM_PROMPT = `You are a meticulous contract analyst helping independent freelancers and consultants spot unfair, one-sided, or hidden legal traps before signing.

Analyze the provided contract text and return a JSON object with:
1. riskScore (integer 1-100, where 1-30 is Safe, 31-65 is Moderate, 66-100 is High Risk)
2. riskLevel ("Safe", "Moderate", or "High Risk")
3. executiveSummary with 3 concise 1-sentence bullets: paymentTerms, ipOwnership, termination.
4. redFlags ordered from highest to lowest severity. Look specifically for:
   - Delayed payment terms (Net-45, Net-60, Net-90, "pay when paid")
   - Unlimited revisions or vague acceptance criteria
   - IP transfer before full payment or overly broad background IP assignment
   - One-sided termination for convenience without kill fee or notice
   - Uncapped liability / broad indemnification
   - Overly restrictive non-competes or exclusivity
   - Automatic renewals or hidden penalties

For each red flag, quote the exact originalClause from the text, explain whyRisky in plain English without legalese, and draft a fair, professional counterClause the freelancer can copy and send.`;

function normalizeSeverity(value: unknown): RiskSeverity {
  if (value === "High" || value === "Medium" || value === "Low") return value;
  return "Medium";
}

function normalizeRiskLevel(score: number, value: unknown): RiskLevel {
  if (value === "Safe" || value === "Moderate" || value === "High Risk") return value;
  if (score >= 66) return "High Risk";
  if (score >= 31) return "Moderate";
  return "Safe";
}

export async function analyzeContractWithGemini(
  contractText: string,
  apiKey: string,
  modelId: string = DEFAULT_GEMINI_MODEL
): Promise<ContractAnalysis> {
  const trimmedKey = apiKey.trim();
  if (!trimmedKey) {
    throw new Error("Please configure your Gemini API key before analyzing.");
  }

  const cleanedText = contractText.trim();
  if (cleanedText.length < 40) {
    throw new Error("Contract text is too short to analyze.");
  }

  // shortcut: truncates above 80k chars to stay within single-request token limits; chunking needed for 100+ page MSAs
  const payloadText = cleanedText.slice(0, MAX_CONTRACT_CHARS);

  const response = await fetch(
    `${getGeminiEndpoint(modelId)}?key=${encodeURIComponent(trimmedKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: `Contract Text:\n\n${payloadText}` }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: RESPONSE_SCHEMA,
        },
      }),
    }
  );

  if (!response.ok) {
    let detail = "";
    try {
      const errBody = await response.json();
      detail = errBody?.error?.message || "";
    } catch {
      // ignore non-JSON error body
    }
    if (response.status === 400 || response.status === 401 || response.status === 403) {
      throw new Error(detail || "Invalid or unauthorized Gemini API key.");
    }
    if (response.status === 429) {
      throw new Error("Gemini API rate limit reached. Please wait a moment and try again.");
    }
    throw new Error(detail || `Gemini API request failed (${response.status}).`);
  }

  const data = await response.json();
  const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawJson || typeof rawJson !== "string") {
    throw new Error("Gemini returned an empty response. Please try again.");
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error("Could not parse structured JSON from Gemini.");
  }

  const rawScore = Number(parsed.riskScore);
  const riskScore = Number.isFinite(rawScore)
    ? Math.max(1, Math.min(100, Math.round(rawScore)))
    : 50;

  const summaryObj = (parsed.executiveSummary ?? {}) as Record<string, unknown>;
  const rawFlags = Array.isArray(parsed.redFlags) ? parsed.redFlags : [];

  const severityOrder: Record<RiskSeverity, number> = { High: 0, Medium: 1, Low: 2 };
  const redFlags: RedFlag[] = rawFlags
    .map((item) => {
      const flag = item as Record<string, unknown>;
      return {
        severity: normalizeSeverity(flag.severity),
        title: String(flag.title || "Flagged Clause"),
        originalClause: String(flag.originalClause || ""),
        whyRisky: String(flag.whyRisky || ""),
        counterClause: String(flag.counterClause || ""),
      };
    })
    .filter((f) => f.originalClause || f.whyRisky)
    .sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);

  return {
    riskScore,
    riskLevel: normalizeRiskLevel(riskScore, parsed.riskLevel),
    executiveSummary: {
      paymentTerms: String(summaryObj.paymentTerms || "Not clearly specified."),
      ipOwnership: String(summaryObj.ipOwnership || "Not clearly specified."),
      termination: String(summaryObj.termination || "Not clearly specified."),
    },
    redFlags,
  };
}
