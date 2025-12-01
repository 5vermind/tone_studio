import type { Metadata } from "next";

import { HomePage } from "@/pages/home";

export const metadata: Metadata = {
  title: "말투 변환기 | 반말·업무용·공지·보고·소개팅·썸 톤 즉시 변환",
  description:
    "텍스트를 붙여넣으면 카톡 반말, 업무용 메일·슬랙, 공지 스타일, 대표님 보고용, 소개팅/썸남/썸녀 톤으로 바로 바꿔주는 말투 변환기입니다.",
  keywords: [
    "말투 변환기",
    "톤 변환",
    "카톡 반말",
    "업무용 메일",
    "공지문",
    "보고용",
    "소개팅 톤",
    "소개팅 말투",
    "썸 말투",
    "썸남 톤",
    "썸남 말투",
    "썸녀 톤",
    "썸녀 말투",
    "문체 변환",
    "AI",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "말투 변환기 | 반말·업무용·공지·보고·소개팅·썸 톤 즉시 변환",
    description:
      "텍스트를 붙여넣으면 원하는 말투로 바로 바꿔주는 Tone Studio. 카톡 반말, 업무용, 공지, 보고, 소개팅, 썸 톤을 지원합니다.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/tone-og.svg",
        width: 1200,
        height: 630,
        alt: "말투 변환기 | Tone Studio",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "말투 변환기 | Tone Studio",
    description: "카톡 반말·업무용·공지·보고·소개팅·썸 톤으로 바로 변환하세요.",
    images: ["/tone-og.svg"],
  },
};

export default function Page() {
  return <HomePage />;
}
