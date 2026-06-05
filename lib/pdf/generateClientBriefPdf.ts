import { readFile } from "node:fs/promises";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { PDF_FIELDS, PDF_TEMPLATE_FILE } from "./pdfCoordinates";
import {
  drawMultilineText,
  formatPdfValue,
  getMaxLines,
  type ClientBriefData,
} from "./pdfHelpers";

const TEMPLATE_URL = new URL("../../Taksh_Studio_Client_brief_form.pdf", import.meta.url);

export async function generateClientBriefPdf(
  formData: ClientBriefData,
): Promise<Uint8Array> {
  if (!formData || typeof formData !== "object") {
    throw new Error("Invalid form data received for PDF generation.");
  }

  let templateBytes: Uint8Array;
  try {
    templateBytes = await readFile(TEMPLATE_URL);
  } catch {
    throw new Error(`PDF template missing: ${PDF_TEMPLATE_FILE}`);
  }

  const pdfDoc = await PDFDocument.load(templateBytes);
  const pages = pdfDoc.getPages();

  if (pages.length < 10) {
    throw new Error("PDF template must contain 10 pages.");
  }

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const color = rgb(0, 0, 0);

  for (const [fieldName, config] of Object.entries(PDF_FIELDS)) {
    const page = pages[config.page - 1];
    if (!page) continue;

    const value = formatPdfValue(formData[fieldName]);
    if (!value) continue;

    const label = config.label ? `${config.label}:` : "";
    const labelWidth = config.labelWidth ?? 118;
    const valueX = label ? config.x + labelWidth : config.x;
    const valueWidth = label ? config.width - labelWidth : config.width;

    if (label) {
      page.drawText(label, {
        x: config.x,
        y: config.y,
        size: config.size,
        font: boldFont,
        color,
      });
    }

    drawMultilineText(value, {
      page,
      x: valueX,
      y: config.y,
      maxWidth: Math.max(60, valueWidth),
      maxLines: getMaxLines(config),
      size: config.size,
      lineHeight: config.lineHeight,
      font,
      color,
    });
  }

  return pdfDoc.save();
}

export type { ClientBriefData } from "./pdfHelpers";
