import { tonePresets } from "@/entities/tone/model/presets";
import type { Tone } from "@/entities/tone/model/types";
import { cn } from "@/shared/lib/cn";

type ToneSelectProps = {
  selectedTone: Tone;
  onSelect: (tone: Tone) => void;
};

export function ToneSelect({ selectedTone, onSelect }: ToneSelectProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {tonePresets.map((preset) => {
        const isActive = preset.id === selectedTone;
        return (
          <button
            key={preset.id}
            onClick={() => onSelect(preset.id)}
            className={cn(
              "flex items-start justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition hover:-translate-y-0.5",
              isActive
                ? "border-slate-900 bg-slate-900 text-white shadow-lg"
                : "border-slate-200 bg-white text-slate-900",
            )}
            type="button"
          >
            <div>
              <p className="text-sm font-semibold">{preset.label}</p>
              <p
                className={cn(
                  "mt-1 text-xs",
                  isActive ? "text-white/80" : "text-slate-600",
                )}
              >
                {preset.helper}
              </p>
            </div>
            <span
              className={cn(
                "mt-1 h-2 w-2 rounded-full",
                isActive ? "bg-amber-300" : "bg-slate-300",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
