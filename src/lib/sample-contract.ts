import type { ContractAnalysis } from "./types";

export const SAMPLE_CONTRACT_NAME = "Sample_Agency_MSA_2026.pdf";

export const SAMPLE_CONTRACT_TEXT = `MASTER INDEPENDENT CONTRACTOR AGREEMENT

1. PAYMENT TERMS
Contractor shall submit invoices upon final Client sign-off of all Deliverables. Client shall pay undisputed invoices within ninety (90) days of receipt ("Net-90"). Client reserves the right to withhold payment if Client's end-client has not yet paid Client for the underlying project.

2. REVISIONS & ACCEPTANCE
Deliverables shall be subject to Client's subjective satisfaction. Contractor agrees to perform unlimited revisions at no additional cost until Client provides written final acceptance.

3. INTELLECTUAL PROPERTY
All work product, drafts, source files, and pre-existing tools created or used by Contractor during the engagement shall immediately become the sole and exclusive property of Client upon creation, regardless of whether Contractor has been paid.

4. TERMINATION
Client may terminate this Agreement at any time for convenience upon twenty-four (24) hours written notice, with no obligation to pay for work in progress or reserved time. Contractor may not terminate this Agreement prior to completion of all active Statements of Work.

5. NON-COMPETE
During the term of this Agreement and for twenty-four (24) months thereafter, Contractor shall not provide design, software, or consulting services to any business in the technology or e-commerce sector anywhere in North America.`;

export const SAMPLE_ANALYSIS: ContractAnalysis = {
  riskScore: 86,
  riskLevel: "High Risk",
  executiveSummary: {
    paymentTerms:
      "Net-90 payment window paired with a 'pay-when-paid' clause that delays or blocks your pay if their end-client stalls.",
    ipOwnership:
      "All work product and even your pre-existing tools transfer immediately upon creation, before you receive a cent.",
    termination:
      "Client can cancel with 24 hours' notice and $0 kill fee for work in progress, while you are locked in.",
  },
  redFlags: [
    {
      severity: "High",
      title: "IP Transfer Before Full Payment & Background IP Grab",
      originalClause:
        "All work product, drafts, source files, and pre-existing tools created or used by Contractor during the engagement shall immediately become the sole and exclusive property of Client upon creation, regardless of whether Contractor has been paid.",
      whyRisky:
        "You lose ownership of your work the moment you type or sketch it—even if the client never pays your invoice. Worse, 'pre-existing tools' could hand over your own code libraries or templates.",
      counterClause:
        "Upon receipt of full and final payment for the applicable Deliverables, Contractor assigns to Client all right, title, and interest in the final Deliverables. Contractor retains sole ownership of all pre-existing tools, libraries, and general know-how, granting Client a non-exclusive license to use any such items embedded in the Deliverables.",
    },
    {
      severity: "High",
      title: "Net-90 Delay & 'Pay-When-Paid' Contingency",
      originalClause:
        'Client shall pay undisputed invoices within ninety (90) days of receipt ("Net-90"). Client reserves the right to withhold payment if Client\'s end-client has not yet paid Client for the underlying project.',
      whyRisky:
        "Waiting 3 months for cash flow is already harsh, and 'pay-when-paid' shifts the client's credit risk onto you: if their customer defaults, you may never get paid for completed work.",
      counterClause:
        "Client shall pay all undisputed invoices within fifteen (15) days of receipt (Net-15), independent of Client's receipt of funds from any third party. Late balances shall accrue interest at 1.5% per month.",
    },
    {
      severity: "High",
      title: "Unlimited Revisions Tied to Subjective Approval",
      originalClause:
        "Deliverables shall be subject to Client's subjective satisfaction. Contractor agrees to perform unlimited revisions at no additional cost until Client provides written final acceptance.",
      whyRisky:
        "Without a revision cap or deemed-acceptance window, a client can endlessly move the goalposts and delay final sign-off—blocking your invoice indefinitely.",
      counterClause:
        "Fixed-fee Deliverables include up to two (2) rounds of consolidated revisions within the agreed scope. Client shall have five (5) business days after delivery to accept or provide written feedback; otherwise, Deliverables are deemed accepted. Additional revisions will be billed at Contractor's standard hourly rate.",
    },
    {
      severity: "Medium",
      title: "One-Sided Termination with Zero Kill Fee",
      originalClause:
        "Client may terminate this Agreement at any time for convenience upon twenty-four (24) hours written notice, with no obligation to pay for work in progress or reserved time.",
      whyRisky:
        "If you turn down other clients to reserve your calendar and they cancel mid-sprint, you eat 100% of the lost time and unbilled work.",
      counterClause:
        "Either party may terminate this Agreement for convenience upon fourteen (14) days' written notice. Upon termination by Client without cause, Client shall pay for all completed milestones, all work in progress on a pro-rata basis, plus a 20% kill fee on the remaining contracted balance.",
    },
    {
      severity: "Medium",
      title: "Overbroad 24-Month Sector Non-Compete",
      originalClause:
        "During the term of this Agreement and for twenty-four (24) months thereafter, Contractor shall not provide design, software, or consulting services to any business in the technology or e-commerce sector anywhere in North America.",
      whyRisky:
        "This effectively bars you from freelancing in your entire industry for two years—far broader than needed to protect the client's confidential information.",
      counterClause:
        "Contractor agrees to maintain the strict confidentiality of Client's non-public proprietary information. Nothing in this Agreement restricts Contractor from providing services to other clients, provided Contractor does not use or disclose Client's Confidential Information.",
    },
  ],
};
