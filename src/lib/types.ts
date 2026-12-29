export type RiskSeverity = "High" | "Medium" | "Low";

export type RiskLevel = "Safe" | "Moderate" | "High Risk";

export interface RedFlag {
  severity: RiskSeverity;
  title: string;
  originalClause: string;
  whyRisky: string;
  counterClause: string;
}

export interface ExecutiveSummary {
  paymentTerms: string;
  ipOwnership: string;
  termination: string;
}

export interface ContractAnalysis {
  riskScore: number;
  riskLevel: RiskLevel;
  executiveSummary: ExecutiveSummary;
  redFlags: RedFlag[];
}
