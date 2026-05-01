import type { OutputFormat } from "../types";

const EXT_MAP: Record<OutputFormat, string> = {
  jpeg: ".jpg",
  png: ".png",
  pdf: ".pdf",
};

export function generateOutputFileName(
  originalName: string,
  outputFormat: OutputFormat
): string {
  const base = originalName.replace(/\.[^.]+$/, "");
  return base + EXT_MAP[outputFormat];
}
