import type { InputFormat, OutputFormat } from "../types";

type Props = {
  inputFormat: InputFormat;
  selected: OutputFormat | null;
  onSelect: (format: OutputFormat) => void;
};

const OPTIONS: Record<InputFormat, OutputFormat[]> = {
  png: ["jpeg", "pdf"],
  jpeg: ["png", "pdf"],
};

const LABELS: Record<OutputFormat, string> = {
  jpeg: "JPEG",
  png: "PNG",
  pdf: "PDF",
};

const DESCRIPTIONS: Record<OutputFormat, string> = {
  jpeg: "非可逆圧縮・ファイルサイズ小",
  png: "可逆圧縮・透明背景に対応",
  pdf: "1ページのPDFファイル",
};

export default function FormatSelector({ inputFormat, selected, onSelect }: Props) {
  const options = OPTIONS[inputFormat];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden animate-card-in">
      <div className="px-5 py-3 bg-slate-50/80 border-b border-slate-200 flex items-center gap-2">
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
        <span className="text-sm font-semibold text-slate-700">Output Format</span>
      </div>

      <div className="p-5 flex gap-3">
        {options.map((fmt) => (
          <button
            key={fmt}
            type="button"
            onClick={() => onSelect(fmt)}
            className={`flex-1 rounded-xl border py-3 px-4 text-left transition-all duration-200 active:scale-[0.98] ${
              selected === fmt
                ? "border-blue-500 bg-blue-50 ring-1 ring-blue-400"
                : "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40"
            }`}
          >
            <p className={`text-sm font-bold ${selected === fmt ? "text-blue-700" : "text-slate-700"}`}>
              {LABELS[fmt]}
            </p>
            <p className={`text-xs mt-0.5 ${selected === fmt ? "text-blue-500" : "text-slate-400"}`}>
              {DESCRIPTIONS[fmt]}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
