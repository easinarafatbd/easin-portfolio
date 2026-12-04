"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ShieldAlert, Truck, Pause, Play } from "lucide-react";

// The live order list inside the admin preview: the fake-order check at work.
// Sample orders, not real customers.
type Status = "confirmed" | "blocked" | "shipped";
type Order = { id: number; item: string; area: string; total: string; status: Status };

const pool: Omit<Order, "id">[] = [
  { item: "Sundarban honey, 1 kg", area: "Mirpur", total: "৳1,450", status: "confirmed" },
  { item: "Ajwa dates, 500 g", area: "Uttara", total: "৳980", status: "shipped" },
  { item: "Ghee, 1 kg", area: "Same IP ×4", total: "৳1,600", status: "blocked" },
  { item: "Mustard oil, 2 L", area: "Dhanmondi", total: "৳720", status: "confirmed" },
  { item: "Pink salt, 1 kg", area: "Gulshan", total: "৳350", status: "shipped" },
  { item: "Black seed honey", area: "Same IP ×3", total: "৳2,100", status: "blocked" },
  { item: "Chia seeds, 250 g", area: "Bashundhara", total: "৳420", status: "confirmed" },
];

const badge: Record<Status, { label: string; icon: typeof Check; cls: string }> = {
  confirmed: { label: "Confirmed", icon: Check, cls: "bg-leaf/12 text-leaf" },
  shipped: { label: "To courier", icon: Truck, cls: "bg-honey/20 text-[#87560f]" },
  blocked: { label: "Blocked", icon: ShieldAlert, cls: "bg-ember/14 text-[#9a4420]" },
};

export function OrderFeed() {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const nextRef = useRef(4);
  const [orders, setOrders] = useState<Order[]>(() => pool.slice(0, 4).map((o, i) => ({ ...o, id: 1042 - i })));

  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => {
      const o = pool[nextRef.current % pool.length];
      nextRef.current += 1;
      setOrders((list) => [{ ...o, id: list[0].id + 1 }, ...list].slice(0, 4));
    }, 3000);
    return () => clearInterval(t);
  }, [reduce, paused]);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[0.95rem] font-semibold">Latest orders</p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-ink"
          aria-label={paused ? "Play the order feed" : "Pause the order feed"}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
      <ul className="flex flex-col gap-1.5">
        <AnimatePresence initial={false} mode="popLayout">
          {orders.map((o) => {
            const b = badge[o.status];
            const Icon = b.icon;
            return (
              <motion.li
                key={o.id}
                layout
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className={`grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl px-3 py-2.5 sm:grid-cols-[3.5rem_1fr_5rem_auto] ${
                  o.status === "blocked" ? "bg-ember/8" : "bg-surface/55"
                }`}
              >
                <span className="hidden text-sm text-muted tabular-nums sm:block">#{o.id}</span>
                <span className="min-w-0">
                  <span className="block truncate text-[0.92rem] font-medium">{o.item}</span>
                  <span className="block text-[0.8rem] text-muted">{o.area}</span>
                </span>
                <span className="hidden text-right text-sm tabular-nums sm:block">{o.total}</span>
                <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[0.78rem] font-semibold ${b.cls}`}>
                  <Icon size={13} aria-hidden /> {b.label}
                </span>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
