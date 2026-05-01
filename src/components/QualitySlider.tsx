type Props = {
  quality: number;
  onChange: (value: number) => void;
};

export default function QualitySlider({ quality, onChange }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden animate-card-in">
      <div className="px-5 py-3 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          <span className="text-sm font-semibold text-slate-700">JPEG Quality</span>
        </div>
        <span className="rounded-full bg-blue-100 px-3 py-0.5 text-xs font-bold text-blue-700">
          {quality}%
        </span>
      </div>

      <div className="p-5">
        <input
          type="range"
          min={10}
          max={100}
          value={quality}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1.5">
          <span>低品質 (10%)</span>
          <span>高品質 (100%)</span>
        </div>
      </div>
    </div>
  );
}
