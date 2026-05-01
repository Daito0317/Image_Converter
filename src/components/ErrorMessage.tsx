type Props = {
  message: string | null;
  onClose: () => void;
};

export default function ErrorMessage({ message, onClose }: Props) {
  if (!message) return null;
  return (
    <div className="animate-fade-up rounded-xl border border-red-200 bg-red-50 px-5 py-4 flex items-start gap-3">
      <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <p className="flex-1 text-sm text-red-700">{message}</p>
      <button
        type="button"
        onClick={onClose}
        className="text-red-300 hover:text-red-500 transition-colors"
        aria-label="閉じる"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
