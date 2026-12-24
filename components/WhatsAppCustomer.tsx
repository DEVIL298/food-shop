"use client";

import { SHOP_NAME } from "../lib/config";

type Maker = (name: string, id: string, total: number) => string;

const MESSAGES: Record<string, Maker> = {
  placed: (n, id, t) =>
    `Hello ${n}! 🙏 We received your order #${id} (₹${t}) at ${SHOP_NAME}. We will update you shortly.`,
  accepted: (n, id) =>
    `Hello ${n}! Your order #${id} at ${SHOP_NAME} is accepted ✅. We are getting it ready.`,
  preparing: (n, id) =>
    `Hello ${n}! Your order #${id} is being prepared 🍽️. It will be on its way soon.`,
  out_for_delivery: (n, id) =>
    `Hello ${n}! Your order #${id} is out for delivery 🚚. Please keep your phone nearby.`,
  delivered: (n, id) =>
    `Thank you ${n}! 🙏 We hope you enjoyed your order #${id} from ${SHOP_NAME}. Please share your feedback with us.`,
  rejected: (n, id) =>
    `Hello ${n}, sorry, we could not accept order #${id} right now. Please call us or try again.`,
};

export default function WhatsAppCustomer({
  name,
  phone,
  orderId,
  status,
  total,
}: {
  name: string;
  phone: string;
  orderId: string;
  status: string;
  total: number;
}) {
  const digits = phone.replace(/\D/g, "");
  const full = digits.length === 10 ? `91${digits}` : digits;
  const make = MESSAGES[status] ?? MESSAGES.placed;
  const text = make(name, orderId.slice(0, 8).toUpperCase(), total);

  return (
    <a
      href={`https://wa.me/${full}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noreferrer"
      className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-1.5 text-sm font-semibold text-white"
    >
      💬 WhatsApp {name.split(" ")[0]}
    </a>
  );
}