"use client";

import { Wand2 } from "lucide-react";
import { useMemo, useState } from "react";

import { tonePresets } from "@/entities/tone/model/presets";
import type { Tone } from "@/entities/tone/model/types";
import { quickSeeds } from "@/shared/config/quick-seeds";
import { ConverterSection } from "@/widgets/converter";
import { InfoPanel } from "@/widgets/info-panel";
import { ResultPanel } from "@/widgets/result-panel";

export function HomePage() {
  const [selectedTone, setSelectedTone] = useState<Tone>("work");
  const [source, setSource] = useState("");
  const [result, setResult] = useState("");
  const [isCopying, setIsCopying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedPreset = useMemo(
    () => tonePresets.find((preset) => preset.id === selectedTone) ?? tonePresets[0],
    [selectedTone],
  );

  const charCount = source.trim().length;

  const handleConvert = async () => {
    const content = source.trim();
    if (!content) {
      setResult("");
      setError("변환할 문장을 입력해 주세요.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/convert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ tone: selectedTone, text: content }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "요청에 실패했습니다.");
      }
      setResult(data.result);
    } catch (fetchError) {
      const fallback = selectedPreset.template.replace(
        "{content}",
        content || "오늘 내용은 이 문장을 샘플로 변환해 보여줍니다.",
      );
      setResult(fallback);
      setError((fetchError as Error).message || "API 호출 중 문제가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    setIsCopying(true);
    try {
      await navigator.clipboard.writeText(result);
    } finally {
      window.setTimeout(() => setIsCopying(false), 700);
    }
  };

  const handleReset = () => {
    setSource("");
    setResult("");
    setError("");
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-amber-50 via-white to-sky-50 text-slate-900">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_20%_20%,#fdf3d3,transparent_25%),radial-gradient(circle_at_80%_0%,#d7f0ff,transparent_20%),radial-gradient(circle_at_70%_70%,#f4e2ff,transparent_22%)]" />

      <main className="relative mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 lg:py-14">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/60 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-amber-400 text-sm font-semibold text-white shadow-lg">
                <Wand2 className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                  tone studio
                </p>
                <h1 className="text-2xl font-semibold sm:text-3xl">말투 변환기</h1>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              원하는 말투를 고르고 텍스트를 붙여넣으면 바로 변환됩니다. 결과는 곧바로 우측 프리뷰에서 확인할 수
              있어요.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-medium text-slate-600">
              <span className="rounded-full bg-slate-900 text-white px-3 py-1">톤 프리셋 4종</span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">입력 길이 카운트</span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">복사 버튼 포함</span>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <ConverterSection
            selectedTone={selectedTone}
            selectedToneLabel={selectedPreset.label}
            onToneChange={setSelectedTone}
            source={source}
            onSourceChange={setSource}
            quickSeeds={quickSeeds}
            charCount={charCount}
            onConvert={handleConvert}
            onReset={handleReset}
            isLoading={isLoading}
          />

          <div className="flex flex-col gap-5">
            <ResultPanel
              toneLabel={selectedPreset.label}
              result={result}
              isLoading={isLoading}
              onCopy={handleCopy}
              isCopying={isCopying}
            />
            {error && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 shadow-sm">
                {error}
              </div>
            )}
            <InfoPanel />
          </div>
        </section>
      </main>
    </div>
  );
}
