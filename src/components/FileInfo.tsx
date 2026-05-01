import type { UploadedImage } from "../types";

type Props = {
  image: UploadedImage;
};

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

const rows: { label: string; key: keyof UploadedImage }[] = [
  { label: "ファイル名", key: "fileName" },
  { label: "形式", key: "inputFormat" },
];

export default function FileInfo({ image }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden animate-card-in">
      <div className="px-5 py-3 bg-slate-50/80 border-b border-slate-200 flex items-center gap-2">
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-sm font-semibold text-slate-700">File Info</span>
      </div>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 p-5 text-sm">
        {rows.map(({ label, key }) => (
          <div key={key} className="contents">
            <dt className="text-slate-400 font-medium">{label}</dt>
            <dd className="text-slate-700 font-semibold truncate">
              {key === "inputFormat"
                ? (image[key] as string).toUpperCase()
                : String(image[key])}
            </dd>
          </div>
        ))}
        <dt className="text-slate-400 font-medium">サイズ</dt>
        <dd className="text-slate-700 font-semibold">{formatSize(image.size)}</dd>
        <dt className="text-slate-400 font-medium">解像度</dt>
        <dd className="text-slate-700 font-semibold">{image.width} × {image.height}</dd>
      </dl>
    </div>
  );
}
