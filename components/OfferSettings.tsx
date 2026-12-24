"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const box =
  "mt-1 w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-sm text-ink outline-none focus:ring-2 focus:ring-saffron";

export default function OfferSettings() {
  const [offerText, setOfferText] = useState("");
  const [offerOn, setOfferOn] = useState(false);
  const [festOn, setFestOn] = useState(false);
  const [festTitle, setFestTitle] = useState("");
  const [giftMin, setGiftMin] = useState("0");
  const [giftText, setGiftText] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    supabase
      .from("shop_settings")
      .select("offer_text, offer_on, festival_on, festival_title, gift_min, gift_text")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => {
        setOfferText(data?.offer_text ?? "");
        setOfferOn(!!data?.offer_on);
        setFestOn(!!data?.festival_on);
        setFestTitle(data?.festival_title ?? "");
        setGiftMin(String(data?.gift_min ?? 0));
        setGiftText(data?.gift_text ?? "");
      });
  }, []);

  const save = async () => {
    setMsg("");
    const g = Number(giftMin);
    if (giftMin.trim() === "" || Number.isNaN(g) || g < 0) {
      setMsg("Free gift amount must be a number (use 0 to switch the gift off).");
      return;
    }
    if (g > 0 && !giftText.trim()) {
      setMsg("Please write what the free gift is.");
      return;
    }
    const { error } = await supabase
      .from("shop_settings")
      .update({
        offer_text: offerText.trim() || null,
        offer_on: offerOn,
        festival_on: festOn,
        festival_title: festTitle.trim() || null,
        gift_min: g,
        gift_text: giftText.trim() || null,
      })
      .eq("id", 1);
    setMsg(error ? error.message : "Saved ✓ Customers see it within a minute.");
  };

  return (
    <div className="mb-5 rounded-2xl border border-amber-200 bg-white p-4">
      <p className="font-semibold">🎉 Offers, festival mode and free gift</p>

      <label className="mt-3 flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          className="h-4 w-4 accent-orange-600"
          checked={offerOn}
          onChange={(e) => setOfferOn(e.target.checked)}
        />
        Show an offer banner at the top of the shop
      </label>
      <input
        className={box}
        maxLength={140}
        value={offerText}
        placeholder="e.g. Use code DIWALI15 for 15% off"
        onChange={(e) => setOfferText(e.target.value)}
      />

      <label className="mt-4 flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          className="h-4 w-4 accent-orange-600"
          checked={festOn}
          onChange={(e) => setFestOn(e.target.checked)}
        />
        Festival mode (gold look + falling diyas and stars)
      </label>
      <input
        className={box}
        maxLength={60}
        value={festTitle}
        placeholder="Greeting, e.g. Happy Diwali!"
        onChange={(e) => setFestTitle(e.target.value)}
      />

      <p className="mt-4 text-sm font-medium">🎁 Free gift for bigger carts</p>
      <div className="mt-1 grid grid-cols-3 gap-2">
        <label className="text-xs text-ink/60">
          Cart of ₹ (0 = off)
          <input
            className={box}
            inputMode="numeric"
            value={giftMin}
            onChange={(e) => setGiftMin(e.target.value)}
          />
        </label>
        <label className="col-span-2 text-xs text-ink/60">
          What is the gift?
          <input
            className={box}
            maxLength={80}
            value={giftText}
            placeholder="e.g. a small sample packet"
            onChange={(e) => setGiftText(e.target.value)}
          />
        </label>
      </div>
      <p className="mt-1 text-xs text-ink/60">
        The gift is based on the items total before any coupon. It shows on the order so you know
        what to pack.
      </p>

      {msg && <p className="mt-3 text-sm">{msg}</p>}
      <button
        onClick={save}
        className="mt-3 rounded-full bg-maroon px-5 py-2 text-sm font-medium text-white hover:bg-orange-700"
      >
        Save
      </button>
    </div>
  );
}