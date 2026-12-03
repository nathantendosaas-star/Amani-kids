import React from "react";

export const AMANI_LETTERS = [
  { char: "A", color: "#7D1938" },
  { char: "M", color: "#E9A119" },
  { char: "A", color: "#2F6FC6" },
  { char: "N", color: "#237A33" },
  { char: "I", color: "#C92A2A" },
] as const;

export function TentIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 13L12 49H52L32 13Z" fill="#E9A119" fillOpacity="0.2" />
      <path d="M27 10L39 49" stroke="#7D1938" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M37 10L13 49" stroke="#7D1938" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M32 18L51 49" stroke="#7D1938" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M10 49H54" stroke="#7D1938" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M32 30L25 49H39L32 30Z" fill="#7D1938" />
    </svg>
  );
}

export function CompactWordmark() {
  return (
    <span className="amani-wordmark inline-flex items-baseline select-none whitespace-nowrap shrink-0" aria-label="Amani Kids Hub">
      <span className="amani-wordmark-name">
        {AMANI_LETTERS.map((l, idx) => <span key={idx} style={{ color: l.color }}>{l.char}</span>)}
      </span>
      <span className="amani-wordmark-sub">Kids Hub</span>
    </span>
  );
}
