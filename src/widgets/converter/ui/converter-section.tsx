import { ToneSelect } from "@/features/tone-select/ui/tone-select";
import { ConvertActions } from "@/features/convert-actions/ui/convert-actions";
import { SourceInput } from "@/features/source-input/ui/source-input";
import type { Tone } from "@/entities/tone/model/types";

type ConverterSectionProps = {
  selectedTone: Tone;
  selectedToneLabel: string;
  onToneChange: (tone: Tone) => void;
  source: string;
  onSourceChange: (value: string) => void;
  quickSeeds: string[];
  charCount: number;
  onConvert: () => void;
  onReset: () => void;
  isLoading: boolean;
};

export function ConverterSection({
  selectedTone,
  selectedToneLabel,
  onToneChange,
  source,
  onSourceChange,
  quickSeeds,
  charCount,
  onConvert,
  onReset,
  isLoading,
}: ConverterSectionProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-white/60 bg-white/90 p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)] backdrop-blur-md sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
            STEP 1
          </span>
          <p className="text-sm font-medium text-slate-600">
            말투를 선택해 주세요.
          </p>
        </div>
        <p className="text-xs text-slate-500">선택한 톤: {selectedToneLabel}</p>
      </div>

      <ToneSelect selectedTone={selectedTone} onSelect={onToneChange} />
      <SourceInput
        value={source}
        onChange={onSourceChange}
        quickSeeds={quickSeeds}
        charCount={charCount}
      />
      <ConvertActions
        onReset={onReset}
        onConvert={onConvert}
        isLoading={isLoading}
      />
    </div>
  );
}
