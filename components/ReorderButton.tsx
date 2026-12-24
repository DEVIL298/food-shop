"use client";

type Line = { id?: string; size: string; qty: number };

export default function ReorderButton({ items }: { items: Line[] }) {
  const go = () => {
    const usable = items.filter((l) => l.id);
    if (usable.length === 0) {
      alert("This is an older order, so please add the items from the menu.");
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem("cart") || "{}") as Record<string, number>;
      for (const l of usable) {
        const key = `${l.id}|${l.size}`;
        saved[key] = (saved[key] || 0) + l.qty;
      }
      localStorage.setItem("cart", JSON.stringify(saved));
      window.location.href = "/";
    } catch {
      alert("Could not add the items. Please order from the menu.");
    }
  };

  return (
    <button
      onClick={go}
      className="rounded-full border-2 border-maroon px-3 py-1 text-xs font-bold text-maroon hover:bg-sand"
    >
      ↻ Order again
    </button>
  );
}