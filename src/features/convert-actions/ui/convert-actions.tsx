type ConvertActionsProps = {
  onReset: () => void;
  onConvert: () => void;
  isLoading: boolean;
};

export function ConvertActions({
  onReset,
  onConvert,
  isLoading,
}: ConvertActionsProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold text-slate-900">
          STEP 3. 변환 버튼을 눌러 결과 확인
        </p>
        <p className="text-xs text-slate-600">
          API 연결 전까지는 프리셋 기반 샘플 결과가 표시됩니다.
        </p>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:shadow-md"
        >
          초기화
        </button>
        <button
          type="button"
          onClick={onConvert}
          className="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0"
        >
          {isLoading ? "변환 중..." : "변환하기"}
        </button>
      </div>
    </div>
  );
}
