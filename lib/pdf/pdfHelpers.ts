import type { PDFFont, PDFPage, RGB } from "pdf-lib";

export type ClientBriefValue =
  | string
  | number
  | boolean
  | string[]
  | null
  | undefined;

export type ClientBriefData = {
  id?: string | number;
  pdf_url?: string | null;
  [key: string]: ClientBriefValue;
};

export type PdfFieldConfig = {
  page: number;
  x: number;
  y: number;
  width: number;
  height?: number;
  size: 8 | 9 | 10 | 11;
  lineHeight?: number;
  label?: string;
  labelWidth?: number;
};

type WrapTextOptions = {
  font: PDFFont;
  size: number;
  maxWidth: number;
  maxLines?: number;
};

type DrawMultilineTextOptions = WrapTextOptions & {
  page: PDFPage;
  x: number;
  y: number;
  lineHeight?: number;
  color: RGB;
};

export function formatPdfValue(value: ClientBriefValue): string {
  if (Array.isArray(value)) return value.filter(Boolean).join("; ");
  if (value === null || value === undefined) return "";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value).trim();
}

export function wrapText(text: string, options: WrapTextOptions): string[] {
  const normalized = text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trim();

  if (!normalized) return [];

  const lines: string[] = [];
  const paragraphs = normalized.split("\n");

  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let currentLine = "";

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (options.font.widthOfTextAtSize(candidate, options.size) <= options.maxWidth) {
        currentLine = candidate;
        continue;
      }

      if (currentLine) lines.push(currentLine);

      if (options.font.widthOfTextAtSize(word, options.size) <= options.maxWidth) {
        currentLine = word;
      } else {
        const chunks = splitLongWord(word, options);
        lines.push(...chunks.slice(0, -1));
        currentLine = chunks.at(-1) ?? "";
      }

      if (options.maxLines && lines.length >= options.maxLines) {
        return truncateLastLine(lines.slice(0, options.maxLines), options);
      }
    }

    if (currentLine) lines.push(currentLine);

    if (options.maxLines && lines.length >= options.maxLines) {
      return truncateLastLine(lines.slice(0, options.maxLines), options);
    }
  }

  return options.maxLines ? lines.slice(0, options.maxLines) : lines;
}

export function drawMultilineText(text: string, options: DrawMultilineTextOptions) {
  const lineHeight = options.lineHeight ?? options.size + 2;
  const lines = wrapText(text, options);

  lines.forEach((line, index) => {
    options.page.drawText(line, {
      x: options.x,
      y: options.y - index * lineHeight,
      size: options.size,
      font: options.font,
      color: options.color,
    });
  });

  return {
    lineCount: lines.length,
    overflowed:
      options.maxLines !== undefined &&
      wrapText(text, { ...options, maxLines: undefined }).length > options.maxLines,
  };
}

export function getMaxLines(config: PdfFieldConfig) {
  if (!config.height) return 1;
  return Math.max(1, Math.floor(config.height / (config.lineHeight ?? config.size + 2)));
}

export function createPdfFileName(clientName: string | null | undefined, date?: string | null) {
  const safeClientName = (clientName || "client")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  const safeDate = (date || new Date().toISOString().slice(0, 10)).slice(0, 10);

  return `${safeClientName || "client"}-${safeDate}.pdf`;
}

function splitLongWord(word: string, options: WrapTextOptions) {
  const chunks: string[] = [];
  let current = "";

  for (const char of word) {
    const candidate = `${current}${char}`;
    if (options.font.widthOfTextAtSize(candidate, options.size) <= options.maxWidth) {
      current = candidate;
    } else {
      if (current) chunks.push(current);
      current = char;
    }
  }

  if (current) chunks.push(current);
  return chunks;
}

function truncateLastLine(lines: string[], options: WrapTextOptions) {
  if (!lines.length) return lines;

  const truncated = [...lines];
  let lastLine = truncated[truncated.length - 1];

  while (
    lastLine.length > 0 &&
    options.font.widthOfTextAtSize(`${lastLine}...`, options.size) > options.maxWidth
  ) {
    lastLine = lastLine.slice(0, -1);
  }

  truncated[truncated.length - 1] = `${lastLine.trimEnd()}...`;
  return truncated;
}
