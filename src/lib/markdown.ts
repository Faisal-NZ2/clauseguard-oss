import type { ContractAnalysis } from "./types";

export function analysisToMarkdown(
  analysis: ContractAnalysis,
  documentName = "Contract"
): string {
  const lines: string[] = [
    `# ClauseGuard OSS — Contract Risk Report`,
    ``,
    `**Document:** ${documentName}  `,
    `**Generated:** ${new Date().toISOString().split("T")[0]}  `,
    `**Overall Risk Score:** ${analysis.riskScore}/100 (${analysis.riskLevel})`,
    ``,
    `## Executive Summary`,
    ``,
    `- **Payment Terms:** ${analysis.executiveSummary.paymentTerms}`,
    `- **IP Ownership:** ${analysis.executiveSummary.ipOwnership}`,
    `- **Termination:** ${analysis.executiveSummary.termination}`,
    ``,
    `## Flagged Clauses (${analysis.redFlags.length})`,
    ``,
  ];

  if (analysis.redFlags.length === 0) {
    lines.push("No significant red flags were detected.");
  } else {
    for (const flag of analysis.redFlags) {
      lines.push(
        `### [${flag.severity.toUpperCase()}] ${flag.title}`,
        ``,
        `**Original Clause:**`,
        `> ${flag.originalClause}`,
        ``,
        `**Why It's Risky:**`,
        `${flag.whyRisky}`,
        ``,
        `**Suggested Counter-Clause:**`,
        `> ${flag.counterClause}`,
        ``,
        `---`,
        ``
      );
    }
  }

  lines.push(
    `*Disclaimer: ClauseGuard OSS provides AI-assisted insights for informational purposes only and does not constitute legal advice.*`
  );

  return lines.join("\n");
}
