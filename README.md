<p align="center">
  <img src="public/logo.svg" alt="ClauseGuard OSS logo" width="84" height="84" />
</p>

<h1 align="center">ClauseGuard OSS</h1>

<p align="center">
  <strong>Spot toxic freelance contract clauses before you sign. Local-first, open-source &amp; 100% private.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-MIT-18181B?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/Local--First-localhost-166534?style=flat-square" alt="Local-First" />
  <img src="https://img.shields.io/badge/Telemetry-Zero-334155?style=flat-square" alt="Zero Telemetry" />
  <img src="https://img.shields.io/badge/Privacy-100%25%20Client--Side-166534?style=flat-square" alt="100% Client-Side" />
  <img src="https://img.shields.io/badge/Model-BYOK%20Gemini%203.5%20Flash%20Lite-18181B?style=flat-square" alt="BYOK Gemini 3.5 Flash Lite" />
</p>

---

## Why ClauseGuard OSS?

Freelancers and independent consultants routinely sign agreements with hidden traps—Net-90 delays, "pay-when-paid" contingencies, unlimited revisions, and IP transfer before payment. **ClauseGuard OSS** runs **locally from your terminal** and opens in your browser at `localhost`: your PDF is parsed in browser memory and analyzed directly via your own Gemini API key (**BYOK**), with zero backend servers, zero accounts, and zero telemetry.

## Preview

<p align="center">
  <img src="docs/demo.gif" alt="ClauseGuard OSS Walkthrough" width="760" />
</p>

<p align="center">
  <img src="docs/preview.png" alt="ClauseGuard OSS Risk Assessment Dashboard" width="760" />
</p>

```text
$ npm run dev

> clauseguard-oss@0.1.0 dev
> next dev

▲ Next.js 16.5.3 (Turbopack)
- Local:        http://localhost:3000
✓ Ready in 1.2s
```

## Privacy & Architecture

ClauseGuard OSS has no backend server and sends zero telemetry. When you scan a contract, everything flows directly inside your local browser session:

```mermaid
flowchart LR
    A["Terminal (npm run dev)"] --> B["Localhost UI (PDF.js in browser)"]
    B --> C["Direct Gemini API (User Key)"]
    C --> D["Risk Dashboard & .md Export"]
```

- **Local-First Runtime:** Launched from your terminal and accessed strictly on `localhost`.
- **In-Browser PDF Extraction:** `pdfjs-dist` parses PDFs locally using the bundled worker (`public/pdf.worker.min.mjs`).
- **Bring Your Own Key (BYOK):** Your `GEMINI_API_KEY` stays in your browser (`localStorage` or `sessionStorage`) and is only sent directly to `generativelanguage.googleapis.com` (`gemini-3.5-flash-lite` with structured JSON output).
- **Light & Dark Themes:** Warm paper light mode and calm charcoal dark mode with a header toggle.

## Quick Start vs. Local Production Build

### Option A — Development Mode (Recommended)

```bash
cd ~
git clone https://github.com/Faisal-NZ2/clauseguard-oss.git
cd clauseguard-oss
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Click **Try with a Sample Risky Contract** to preview the full dashboard immediately, or click **Configure API Key** and paste a key from [Google AI Studio](https://aistudio.google.com/apikey).

### Option B — Local Production Build (`out/`)

Build the static export locally and serve it on `localhost`:

```bash
npm run build
npx serve out
```

No environment variables, database, or cloud hosting is required.

## Configuration & Inputs Reference

| Setting / Input | Options / Limit | Behavior |
| --- | --- | --- |
| `GEMINI_API_KEY` (`localStorage`) | Default | Stored in browser `localStorage` on your device across reloads. |
| `GEMINI_API_KEY` (`sessionStorage`) | Ephemeral | Stored in browser `sessionStorage` and auto-cleared when the tab closes. |
| PDF Upload | `.pdf`, up to `15 MB` | Extracted 100% locally via `pdfjs-dist` + `public/pdf.worker.min.mjs`. |
| Plain Text Paste | Any contract text | Truncated at 80,000 characters to stay within single-request limits. |
| Sample Contract | Built-in | Instant pre-analyzed risky agency MSA preview—no API key needed. |
| Risk Score Categories | `1–30` Safe · `31–65` Moderate · `66–100` High Risk | Displayed with circular score gauge and severity filter pills (`High`, `Medium`, `Low`). |
| Markdown Export | `.md` download | Generates a local report with summary, quotes, explanations, and counter-clauses. |

## Security & Trust Notes

- **Browser-Only Key Storage:** Your `GEMINI_API_KEY` is never committed to git, saved in project files, sent to a maintainer server, or logged.
- **Zero Telemetry:** No analytics scripts, tracking pixels, cookies, or third-party reporting.
- **Direct API Calls Only:** No files ever leave your machine; only the extracted contract text is sent directly from your browser to `generativelanguage.googleapis.com` when you explicitly trigger a scan. Contract text sent to `generativelanguage.googleapis.com` is governed by your Google Gemini API terms and privacy policy.

## Contributing

1. Fork the repository and create a feature branch.
2. Run `npm run lint` and `npm run build` to verify TypeScript, ESLint, and static export pass.
3. Open a pull request with a clear description of your change.

## Legal Disclaimer

*ClauseGuard OSS provides AI-assisted insights for informational purposes only and does not constitute legal advice.*

## License

Licensed under the [MIT License](LICENSE).

---

### Support This Project

If ClauseGuard OSS helped you spot a risky contract clause, you can support ongoing maintenance via [PayPal.me](https://paypal.me/FaisalNZ1).
