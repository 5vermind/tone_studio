type ResultPanelProps = {
  toneLabel: string;
  result: string;
  isLoading: boolean;
  onCopy: () => void;
  isCopying: boolean;
};

export function ResultPanel({
  toneLabel,
  result,
  isLoading,
  onCopy,
  isCopying,
}: ResultPanelProps) {
  return (
    <div className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)] backdrop-blur-md sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            preview
          </p>
          <h2 className="text-lg font-semibold">변환 결과</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-800">
            {toneLabel}
          </span>
          <button
            type="button"
            onClick={onCopy}
            disabled={!result}
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isCopying ? "복사됨" : "복사"}
          </button>
        </div>
      </div>

      <div className="mt-4 min-h-[180px] rounded-2xl border border-slate-100 bg-slate-900 text-white px-4 py-4 shadow-inner">
        {isLoading ? (
          <div className="space-y-3 text-sm text-white/80">
            <div className="h-3 w-24 rounded-full bg-white/20" />
            <div className="h-3 w-10 rounded-full bg-white/15" />
          </div>
        ) : result ? (
          <p className="whitespace-pre-line text-sm leading-relaxed text-white/90">
            {result}
          </p>
        ) : (
          <div className="space-y-2 text-sm leading-relaxed text-white/80">
            <p>변환 결과가 여기에 표시됩니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
