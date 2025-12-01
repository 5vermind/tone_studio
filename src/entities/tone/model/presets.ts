import type { TonePreset } from "./types";

export const tonePresets: TonePreset[] = [
  {
    id: "casual",
    label: "카톡 반말",
    helper: "가볍게, 친한 친구에게 말하듯",
    template:
      "내가 대신 전달할게. {content} 여유 있을 때 확인해줘. 궁금한 거 있으면 바로 물어봐.",
  },
  {
    id: "work",
    label: "업무용",
    helper: "슬랙·메일용 깔끔한 톤",
    template:
      "안녕하세요, 공유드립니다. {content} 확인 후 피드백 부탁드립니다. 감사합니다.",
  },
  {
    id: "notice",
    label: "공지 스타일",
    helper: "학교·동아리 공지처럼 정돈된 톤",
    template:
      "다음과 같이 안내드립니다. {content} 일정과 세부 내용을 확인해 주세요.",
  },
  {
    id: "exec",
    label: "대표님 보고용",
    helper: "요점만 정리해 올리는 톤",
    template:
      "보고드립니다. {content} 추가 요청 사항 있으면 말씀해 주시면 바로 반영하겠습니다.",
  },
  {
    id: "date_male",
    label: "소개팅 톤 (남성)",
    helper: "친근하고 매너 있게, 짧고 밝게",
    template:
      "안녕하세요! {content} 편하실 때 말씀 주세요. 기다리고 있겠습니다 :)",
  },
  {
    id: "date_female",
    label: "소개팅 톤 (여성)",
    helper: "부드럽고 따뜻하게, 부담 없이",
    template:
      "안녕하세요 :) {content} 괜찮으실 때 답 주시면 좋을 것 같아요. 좋은 하루 보내세요!",
  },
  {
    id: "crush_male",
    label: "썸남 톤",
    helper: "편안하지만 매너 있게, 살짝 설레게",
    template:
      "오늘 하루 어땠나요? {content} 시간 괜찮으면 같이 이야기 나눠요 :)",
  },
  {
    id: "crush_female",
    label: "썸녀 톤",
    helper: "따뜻하고 배려 있게, 은근하게 표현",
    template:
      "안녕하세요 :) {content} 편하실 때 답 주시면 좋겠어요. 천천히 이야기 이어가요!",
  },
];
