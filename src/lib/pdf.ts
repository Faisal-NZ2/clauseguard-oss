export const MAX_PDF_BYTES = 15 * 1024 * 1024; // 15 MB

export async function extractTextFromPdf(file: File): Promise<string> {
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    throw new Error("Please select a valid PDF file.");
  }
  if (file.size > MAX_PDF_BYTES) {
    throw new Error("PDF exceeds the 15 MB client-side limit.");
  }

  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;

  const pages: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .filter(Boolean);
    pages.push(strings.join(" "));
  }

  const fullText = pages.join("\n\n").trim();
  if (!fullText) {
    throw new Error(
      "No selectable text found in this PDF. If it is a scanned image, please paste the contract text directly."
    );
  }

  return fullText;
}
