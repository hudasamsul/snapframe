"use client";

import type { TimerDuration } from "@/types/photo";

interface TimerSelectorProps {
  value: TimerDuration;
  onChange: (value: TimerDuration) => void;
  disabled?: boolean;
}

const options: TimerDuration[] = [5, 7, 10];

export function TimerSelector({
  value,
  onChange,
  disabled = false,
}: TimerSelectorProps) {
  return (
    <div>
      <p className="mb-2 text-xs font-medium text-zinc-500">Self timer</p>

      <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/8 bg-white/[0.02] p-1">
        {options.map((option) => {
          const selected = value === option;

          return (
            <button
              key={option}
              type="button"
              disabled={disabled}
              onClick={() => onChange(option)}
              aria-pressed={selected}
              className={[
                "min-h-10 rounded-lg px-3 text-xs font-medium",
                "transition-colors duration-200",
                "disabled:cursor-not-allowed disabled:opacity-40",
                selected
                  ? "bg-white text-black"
                  : "text-zinc-500 hover:bg-white/5 hover:text-white",
              ].join(" ")}
            >
              {option}s
            </button>
          );
        })}
      </div>
    </div>
  );
}
