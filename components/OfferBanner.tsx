"use client";

import { useOffer } from "./useOffer";

export default function OfferBanner() {
  const o = useOffer();
  if (!o.loaded) return null;

  const offer = o.on && o.text ? o.text : "";
  const greeting = o.festival ? o.festivalTitle : "";
  if (!offer && !greeting) return null;

  return (
    <div
      className={`px-4 py-2 text-center text-sm font-bold ${
        o.festival ? "bg-ink text-turmeric" : "bg-turmeric text-ink"
      }`}
    >
      {greeting && <span className="font-display text-base">{greeting}</span>}
      {greeting && offer && <span> · </span>}
      {offer && <span>{offer}</span>}
    </div>
  );
}