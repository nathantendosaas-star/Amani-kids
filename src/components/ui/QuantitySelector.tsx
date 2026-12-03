import React from "react";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  compact?: boolean;
}

export function QuantitySelector({
  value,
  min = 1,
  max = 10,
  onChange,
  compact = false,
}: QuantitySelectorProps) {
  const btnSize = compact ? "h-8 w-8" : "h-10 w-10";
  return (
    <div className="inline-flex items-center rounded-sm border border-[var(--line)] bg-[var(--surface)]">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`flex ${btnSize} items-center justify-center text-[var(--ink)] hover:bg-[var(--ivory)] disabled:opacity-35 transition-colors`}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span
        className={`min-w-8 text-center font-medium tabular-nums text-[var(--ink)] ${
          compact ? "text-xs" : "text-sm px-1"
        }`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`flex ${btnSize} items-center justify-center text-[var(--ink)] hover:bg-[var(--ivory)] disabled:opacity-35 transition-colors`}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
