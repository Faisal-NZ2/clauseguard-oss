import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { analysisToMarkdown } from "../src/lib/markdown.ts";
import { SAMPLE_ANALYSIS } from "../src/lib/sample-contract.ts";

describe("ClauseGuard Core Logic", () => {
  it("generates structured markdown report", () => {
    const md = analysisToMarkdown(SAMPLE_ANALYSIS, "Test_MSA.pdf");
    assert.match(md, /ClauseGuard OSS — Contract Risk Report/);
    assert.match(md, /\*\*Overall Risk Score:\*\* 86\/100 \(High Risk\)/);
    assert.match(md, /## Executive Summary/);
    assert.match(md, /Suggested Counter-Clause/);
    assert.match(md, /Disclaimer: ClauseGuard OSS/);
  });
});
