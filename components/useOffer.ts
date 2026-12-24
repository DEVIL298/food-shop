"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export type Offer = {
  text: string;
  on: boolean;
  festival: boolean;
  festivalTitle: string;
  giftMin: number;
  giftText: string;
  loaded: boolean;
};

const EMPTY: Offer = {
  text: "",
  on: false,
  festival: false,
  festivalTitle: "",
  giftMin: 0,
  giftText: "",
  loaded: false,
};

export function useOffer() {
  const [offer, setOffer] = useState<Offer>(EMPTY);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("shop_settings")
        .select("offer_text, offer_on, festival_on, festival_title, gift_min, gift_text")
        .eq("id", 1)
        .maybeSingle();
      if (data) {
        setOffer({
          text: data.offer_text ?? "",
          on: !!data.offer_on,
          festival: !!data.festival_on,
          festivalTitle: data.festival_title ?? "",
          giftMin: Number(data.gift_min ?? 0),
          giftText: data.gift_text ?? "",
          loaded: true,
        });
      } else {
        setOffer((o) => ({ ...o, loaded: true }));
      }
    };
    load();
    const timer = setInterval(load, 60000);
    return () => clearInterval(timer);
  }, []);

  return offer;
}