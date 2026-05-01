type Props = {
  url: string;
  label: string;
  alt?: string;
};

export default function ImagePreview({ url, label, alt = "preview" }: Props) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        {label}
      </span>
      <img
        src={url}
        alt={alt}
        className="max-h-56 max-w-full rounded-xl border border-slate-200 object-contain shadow-sm"
      />
    </div>
  );
}
