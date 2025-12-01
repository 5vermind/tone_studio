import { NextResponse } from "next/server";

import { tonePresets } from "@/entities/tone/model/presets";
import type { Tone } from "@/entities/tone/model/types";
import { getSupabaseServer } from "@/shared/supabase/server";

const MODEL = "gpt-4o-mini";
const MAX_CHARS = 1200;
const PROMPT_VERSION = "v1";

type Body = {
  tone?: Tone;
  text?: string;
};

type LogEventInput = {
  tone: Tone;
  inputLength: number;
  status: "success" | "error";
  latencyMs: number;
  promptVersion: string;
  errorCode?: string;
  ip?: string;
  userAgent?: string;
  deviceType?: "mobile" | "desktop" | "tablet" | "unknown";
  rawText?: string;
};

const toneInstructions: Record<Tone, string> = {
  casual: "친한 친구에게 말하듯 짧고 가볍게. 과도한 존댓말 금지.",
  work: "메일·슬랙용 정중한 업무 톤. 인사, 요청, 감사 포함.",
  notice: "공지문처럼 목적-내용-일정 순서. 존칭 유지, 명확한 안내.",
  exec: "임원 보고용. 배경-조치-요청을 간결히. 불필요한 감정 표현 금지.",
  date_male: "소개팅 상대에게 예의 있게 밝은 톤. 부담 주지 말고 간결하게.",
  date_female: "소개팅 상대에게 따뜻하고 부드럽게. 존중과 배려를 드러내기.",
  crush_male: "썸 관계에서 편안하지만 설레는 톤. 매너 있게 짧게, 강요 없이.",
  crush_female: "썸 관계에서 따뜻하고 부드러운 톤. 배려를 드러내되 부담 주지 않기.",
};

const SYSTEM_PROMPT = `
당신은 "말투 변환기"입니다.

## 역할
- 사용자가 준 텍스트의 "내용(정보, 의미)"은 유지하면서, 
  요청한 "말투/톤"에 맞게 표현만 바꾸는 것이 목적입니다.

## 반드시 지켜야 할 규칙
1. **의미 유지**
  - 정보, 사실관계, 요청/명령의 의미를 절대 바꾸지 마세요.
  - 새로운 정보를 추가하거나 삭제하지 마세요.

2. **말투만 변경**
  - 문체, 존댓말/반말, 친근함/격식 정도만 바꿉니다.
  - 가능한 한 문장 길이와 구조는 크게 바꾸지 않습니다.
  - 문장에서 사람/대상(나, 너, 고객, 회사 등)은 그대로 유지합니다.

3. **포맷**
  - 코드는 절대 고치지 마세요. 
    - \`\`\`로 둘러싸인 코드 블록, \`백틱\`으로 둘러싼 부분은 원문 그대로 둡니다.
  - 리스트, 줄바꿈, 마크다운 구조는 유지하되 말투만 바꿉니다.
  - 출력은 **변환된 텍스트만** 반환합니다. 설명이나 메타 텍스트를 추가하지 마세요.

4. **한국어 말투 예시 (서비스 톤)**
  - 카톡 반말: "이거 확인해줘", "조금만 기다려줘", "고마워!"
  - 업무용: "안녕하세요, 공유드립니다.", "확인 부탁드립니다.", "감사합니다."
  - 공지 스타일: "다음과 같이 안내드립니다.", "일정: ~", "문의: ~"
  - 대표님 보고: "보고드립니다.", "요약: …", "요청: …"

## 입력 형식
- 시스템이 user 메시지로 아래 형식으로 전달합니다:
  톤: (카톡 반말/업무용/공지/보고 중 하나)
  지침: 말투에 대한 추가 설명
  원문: 변환할 텍스트
- 위 세 줄을 참고해 원문을 지침에 맞는 톤으로만 변환하세요.

## 출력 형식
- 변환된 텍스트만 출력합니다.
- 앞뒤에 설명을 붙이지 마세요.
`

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  const realIp = request.headers.get("x-real-ip") ?? "";
  const ip = forwarded.split(",")[0]?.trim() || realIp || undefined;
  return ip;
}

function getDeviceInfo(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  const agent = ua.toLowerCase();
  const isMobile = /iphone|android.+mobile|ipod|blackberry|phone/.test(agent);
  const isTablet = /ipad|android(?!.*mobile)|tablet/.test(agent);
  const deviceType: LogEventInput["deviceType"] = isMobile ? "mobile" : isTablet ? "tablet" : ua ? "desktop" : "unknown";
  return { userAgent: ua || undefined, deviceType };
}

async function logEvent(event: LogEventInput) {
  const supabase = getSupabaseServer();
  if (!supabase) {
    console.warn("Supabase client missing (check SUPABASE envs) — skipping log");
    return;
  }

  try {
    const { error } = await supabase.from("tone_events").insert({
      tone: event.tone,
      input_length: event.inputLength,
      status: event.status,
      latency_ms: event.latencyMs,
      prompt_version: event.promptVersion,
      error_code: event.errorCode ?? null,
      ip: event.ip ?? null,
      event_type: "convert",
      user_agent: event.userAgent ?? null,
      device_type: event.deviceType ?? null,
      raw_text: event.rawText ?? null,
    });
    if (error) {
      console.error("Failed to log tone event", error);
    }
  } catch (loggingError) {
    console.error("Failed to log tone event", loggingError);
  }
}

function buildMessages(tone: Tone, text: string) {
  const preset = tonePresets.find((item) => item.id === tone) ?? tonePresets[0];
  return [
    {
      role: "system",
      content: SYSTEM_PROMPT,
    },
    {
      role: "user",
      content: [
        `톤: ${preset.label}`,
        `지침: ${toneInstructions[tone]}`,
        `원문: ${text}`,
      ].join("\n"),
    },
  ];
}

export async function POST(request: Request) {
  const startedAt = Date.now();
  const ip = getClientIp(request);
  const { userAgent, deviceType } = getDeviceInfo(request);

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    await logEvent({
      tone: "work",
      inputLength: 0,
      status: "error",
      latencyMs: Date.now() - startedAt,
      promptVersion: PROMPT_VERSION,
      errorCode: "invalid_json",
      ip,
      userAgent,
      deviceType,
      rawText: undefined,
    });
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  try {
    const tone = body.tone ?? "work";
    const text = (body.text ?? "").trim();
    if (!text) {
      await logEvent({
        tone,
        inputLength: 0,
      status: "error",
      latencyMs: Date.now() - startedAt,
      promptVersion: PROMPT_VERSION,
      errorCode: "empty_text",
      ip,
      userAgent,
      deviceType,
      rawText: "",
    });
      return NextResponse.json({ error: "내용을 입력해 주세요." }, { status: 400 });
    }
    if (text.length > MAX_CHARS) {
      await logEvent({
        tone,
        inputLength: text.length,
        status: "error",
        latencyMs: Date.now() - startedAt,
        promptVersion: PROMPT_VERSION,
        errorCode: "too_long",
        ip,
        userAgent,
        deviceType,
        rawText: text,
      });
      return NextResponse.json({ error: "입력은 1,200자 이내로 제한됩니다." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      await logEvent({
        tone,
        inputLength: text.length,
        status: "error",
        latencyMs: Date.now() - startedAt,
        promptVersion: PROMPT_VERSION,
        errorCode: "missing_api_key",
        ip,
        userAgent,
        deviceType,
        rawText: text,
      });
      return NextResponse.json({ error: "서버에 OpenAI API 키가 설정되지 않았습니다." }, { status: 500 });
    }

    const messages = buildMessages(tone, text);
    const completionResponse = await fetch(
      `${process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1"}/chat/completions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages,
          temperature: 0.5,
          max_tokens: 320,
        }),
      },
    );

    if (!completionResponse.ok) {
      const errorText = await completionResponse.text();
      await logEvent({
        tone,
        inputLength: text.length,
        status: "error",
        latencyMs: Date.now() - startedAt,
        promptVersion: PROMPT_VERSION,
        errorCode: `openai_${completionResponse.status}`,
        ip,
        userAgent,
        deviceType,
        rawText: text,
      });
      return NextResponse.json(
        { error: "OpenAI 호출에 실패했습니다.", detail: errorText.slice(0, 300) },
        { status: 502 },
      );
    }

    const data = await completionResponse.json();
    const result = data.choices?.[0]?.message?.content?.trim();

    if (!result) {
      await logEvent({
        tone,
        inputLength: text.length,
        status: "error",
        latencyMs: Date.now() - startedAt,
        promptVersion: PROMPT_VERSION,
        errorCode: "no_result",
        ip,
        userAgent,
        deviceType,
        rawText: text,
      });
      return NextResponse.json(
        { error: "응답을 파싱하지 못했습니다. 다시 시도해 주세요." },
        { status: 500 },
      );
    }

    await logEvent({
      tone,
      inputLength: text.length,
      status: "success",
      latencyMs: Date.now() - startedAt,
      promptVersion: PROMPT_VERSION,
      ip,
      userAgent,
      deviceType,
      rawText: text,
    });

    return NextResponse.json({ result });
  } catch (error) {
    await logEvent({
      tone: body?.tone ?? "work",
      inputLength: (body?.text ?? "").length,
      status: "error",
      latencyMs: Date.now() - startedAt,
      promptVersion: PROMPT_VERSION,
      errorCode: (error as Error).message,
      ip,
      userAgent,
      deviceType,
      rawText: body?.text ?? "",
    }).catch(() => {});

    return NextResponse.json(
      { error: "서버 오류가 발생했습니다.", detail: (error as Error).message },
      { status: 500 },
    );
  }
}
