type SourceInputProps = {
  value: string;
  onChange: (value: string) => void;
  quickSeeds: string[];
  charCount: number;
};

export function SourceInput({
  value,
  onChange,
  quickSeeds,
  charCount,
}: SourceInputProps) {
  return (
    <div className="mt-2 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            STEP 2
          </span>
          <p className="text-sm font-medium text-slate-700">
            변환할 내용을 붙여넣으세요.
          </p>
        </div>
        <p className="text-xs text-slate-500">{charCount}자</p>
      </div>

      <textarea
        className="h-44 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 shadow-inner outline-none ring-2 ring-transparent transition focus:ring-slate-900/30"
        placeholder="예: 오늘 팀 미팅을 3시로 옮겨야 합니다. 모두 확인 부탁드립니다."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="변환할 텍스트"
      />

      <div className="flex flex-wrap gap-2">
        {quickSeeds.map((seed) => (
          <button
            key={seed}
            onClick={() => onChange(seed)}
            type="button"
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-900 hover:text-white"
          >
            {seed}
          </button>
        ))}
      </div>
    </div>
  );
}
