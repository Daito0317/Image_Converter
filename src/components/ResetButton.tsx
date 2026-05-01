type Props = {
  onClick: () => void;
};

export default function ResetButton({ onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M4 4v5h.582m0 0a8.001 8.001 0 0115.356 2M4.582 9H9m6 6v5h.418m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
      リセット
    </button>
  );
}
