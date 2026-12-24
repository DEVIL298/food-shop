"use client";

import { useEffect } from "react";
import { useOffer } from "./useOffer";

// Switches the whole site to the festival colours when festival mode is ON
export default function FestivalTheme() {
  const o = useOffer();

  useEffect(() => {
    const root = document.documentElement;
    if (o.festival) root.dataset.festival = "on";
    else delete root.dataset.festival;
    return () => {
      delete root.dataset.festival;
    };
  }, [o.festival]);

  return null;
}

const ICONS = ["🪔", "✨", "⭐", "🪔", "✨", "🎆", "⭐", "✨", "🪔", "✨"];

// Falling diyas and stars on the banner (only in festival mode)
export function Sparkles() {
  const o = useOffer();
  if (!o.festival) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {ICONS.map((icon, i) => (
        <span
          key={i}
          className="fall absolute top-0 text-2xl"
          style={{
            left: `${i * 10 + 4}%`,
            animationDelay: `${i * 0.7}s`,
            animationDuration: `${6 + (i % 4)}s`,
          }}
        >
          {icon}
        </span>
      ))}
    </div>
  );
}