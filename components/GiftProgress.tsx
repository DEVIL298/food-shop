"use client";

import { useFees } from "./useFees";
import { useOffer } from "./useOffer";

export default function GiftProgress({ subtotal }: { subtotal: number }) {
  const f = useFees();
  const o = useOffer();
  const giftOn = o.giftMin > 0 && o.giftText !== "";
  const max = giftOn ? Math.max(o.giftMin, f.freeMin) : f.freeMin;
  if (max <= 0) return null;

  const pct = Math.min(100, Math.round((subtotal / max) * 100));
  const tick =
    giftOn && f.freeMin > 0 && f.freeMin < max ? Math.round((f.freeMin / max) * 100) : null;

  let text: React.ReactNode;
  if (subtotal < f.freeMin) {
    text = (
      <>
        🚚 Add <b className="text-maroon">₹{f.freeMin - subtotal}</b> more for FREE delivery
      </>
    );
  } else if (giftOn && subtotal < o.giftMin) {
    text = (
      <>
        🎉 Free delivery unlocked! Add <b className="text-maroon">₹{o.giftMin - subtotal}</b> more
        for a FREE GIFT: {o.giftText}
      </>
    );
  } else if (giftOn) {
    text = (
      <span className="text-leaf">
        🎁 You unlocked a FREE GIFT: <b>{o.giftText}</b>
      </span>
    );
  } else {
    text = <span className="text-leaf">🎉 You unlocked FREE delivery!</span>;
  }

  return (
    <div className="mb-4 rounded-2xl border border-amber-200 bg-white p-3">
      <p className="text-sm font-semibold">{text}</p>
      <div className="relative mt-5 h-2.5 rounded-full bg-sand">
        <div
          className="h-full rounded-full bg-gradient-to-r from-saffron to-maroon transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
        {tick !== null && (
          <span
            className="absolute top-1/2 h-4 w-0.5 -translate-y-1/2 bg-ink/30"
            style={{ left: `${tick}%` }}
          />
        )}
        <span
          className="absolute -top-4 text-xl transition-all duration-500"
          style={{ left: `calc(${pct}% - 14px)` }}
        >
          🚚
        </span>
        {giftOn && <span className="absolute -top-4 right-0 text-xl">🎁</span>}
      </div>
    </div>
  );
}