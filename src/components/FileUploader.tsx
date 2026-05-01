import { useRef, useState } from "react";

type Props = {
  onFileSelected: (file: File) => void;
  onError: (message: string) => void;
};

export default function FileUploader({ onFileSelected, onError }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    if (files.length > 1) {
      onError("1枚の画像のみアップロードできます");
      return;
    }
    onFileSelected(files[0]);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    handleFiles(e.target.files);
    e.target.value = "";
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 border-dashed bg-white p-10 text-center transition-all duration-300 cursor-pointer ${
        isDragging
          ? "border-blue-400 bg-blue-50 scale-[1.01] ring-4 ring-blue-100"
          : "border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 hover:-translate-y-0.5 hover:shadow-xl"
      } shadow-soft`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative flex flex-col items-center gap-4">
        {/* Icon */}
        <div className="grid h-16 w-16 place-items-center rounded-2xl border border-slate-200 bg-white shadow-sm animate-soft-float">
          <svg className="h-8 w-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
        </div>

        <div>
          <p className="text-base font-semibold text-slate-700">
            {isDragging ? "ここにドロップ" : "PNG / JPEG をドラッグ&ドロップ"}
          </p>
          <p className="mt-1 text-sm text-slate-400">または</p>
        </div>

        <button
          type="button"
          className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 active:scale-[0.98] transition-all"
          onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
        >
          ファイルを選択
        </button>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2 text-xs text-slate-400">
          PNG / JPEG のみ対応 &nbsp;·&nbsp; 最大 10 MB &nbsp;·&nbsp; 1 枚まで
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
