import type { InputFormat } from "../types";

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME = ["image/png", "image/jpeg"];
const ALLOWED_EXT = [".png", ".jpg", ".jpeg"];

export function validateFile(file: File): string | null {
  if (!ALLOWED_MIME.includes(file.type)) {
    return "PNGまたはJPEGファイルを選択してください";
  }
  const ext = "." + file.name.split(".").pop()?.toLowerCase();
  if (!ALLOWED_EXT.includes(ext)) {
    return "PNGまたはJPEGファイルを選択してください";
  }
  if (file.size > MAX_SIZE_BYTES) {
    return "ファイルサイズが上限を超えています（最大10MB）";
  }
  return null;
}

export function getInputFormat(file: File): InputFormat {
  return file.type === "image/png" ? "png" : "jpeg";
}
