export function InfoPanel() {
  return (
    <div className="grid gap-4 rounded-3xl border border-white/60 bg-white/90 p-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)] backdrop-blur-md sm:grid-cols-2 sm:p-6">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <p className="text-sm font-semibold">톤 요약 가이드</p>
        </div>
        <ul className="space-y-2 text-xs text-slate-600">
          <li>카톡 반말: 호칭 최소, 짧은 문장, 친근한 마침표.</li>
          <li>업무용: 인사말, 요청/마감 기입, 감사 문구 포함.</li>
          <li>공지 스타일: 목적-내용-일정 순으로 배치.</li>
          <li>대표님 보고용: 배경-조치-요청을 간결하게.</li>
          <li>소개팅(남/여): 예의 있게 밝고 부드럽게, 부담 없는 길이로.</li>
          <li>썸남/썸녀: 편안하면서 설레게, 강요 없이 부드럽게.</li>
        </ul>
      </div>
      <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-4 text-xs text-slate-600">
        <p className="text-sm font-semibold text-slate-800">광고/추가 안내 자리</p>
        <p>
          추후 AdSense 또는 사용 가이드 배너를 넣을 영역입니다. 메인 변환 흐름을 가리지 않는 위치로 확보해 두었습니다.
        </p>
      </div>
    </div>
  );
}
