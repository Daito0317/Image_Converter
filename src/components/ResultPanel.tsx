import type { ConvertedFile, UploadedImage } from "../types";
import ImagePreview from "./ImagePreview";

type Props = {
  convertedFile: ConvertedFile;
  uploadedImage: UploadedImage;
};

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function sizeDiff(before: number, after: number) {
  const pct = ((after - before) / before) * 100;
  return pct <= 0
    ? { label: "削減", value: Math.abs(pct).toFixed(1) + "%", positive: true }
    : { label: "増加", value: "+" + pct.toFixed(1) + "%", positive: false };
}

export default function ResultPanel({ convertedFile, uploadedImage }: Props) {
  const isPdf = convertedFile.outputFormat === "pdf";
  const diff = sizeDiff(uploadedImage.size, convertedFile.size);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden animate-card-in">
      <div className="px-5 py-3 bg-slate-50/80 border-b border-slate-200 flex items-center gap-2">
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-sm font-semibold text-slate-700">Result</span>
      </div>

      <div className="p-5 space-y-5">
        {/* 画像プレビュー（PDF以外） */}
        {!isPdf && convertedFile.previewUrl && (
          <div className="flex gap-6 justify-center flex-wrap">
            <ImagePreview url={uploadedImage.previewUrl} label="Before" alt="before" />
            <ImagePreview url={convertedFile.previewUrl} label="After" alt="after" />
          </div>
        )}

        {/* PDFアイコン表示 */}
        {isPdf && (
          <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-red-100 shrink-0">
              <span className="text-sm font-bold text-red-600">PDF</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">{convertedFile.fileName}</p>
              <p className="text-xs text-slate-500 mt-0.5">{formatSize(convertedFile.size)}</p>
            </div>
          </div>
        )}

        {/* ファイルサイズ比較 */}
        <div className="grid grid-cols-3 gap-3 text-center text-sm">
          <div className="rounded-xl bg-slate-50 border border-slate-200 py-3 px-2">
            <p className="text-xs text-slate-400 font-medium">変換前</p>
            <p className="mt-1 font-bold text-slate-700">{formatSize(uploadedImage.size)}</p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 py-3 px-2">
            <p className="text-xs text-slate-400 font-medium">変換後</p>
            <p className="mt-1 font-bold text-slate-700">{formatSize(convertedFile.size)}</p>
          </div>
          <div className={`rounded-xl border py-3 px-2 ${diff.positive ? "bg-green-50 border-green-200" : "bg-orange-50 border-orange-200"}`}>
            <p className={`text-xs font-medium ${diff.positive ? "text-green-500" : "text-orange-400"}`}>{diff.label}</p>
            <p className={`mt-1 font-bold ${diff.positive ? "text-green-700" : "text-orange-600"}`}>{diff.value}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
