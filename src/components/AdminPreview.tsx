import { LayoutGrid, Package, Boxes, TicketPercent, Users, ShieldCheck } from "lucide-react";
import { OrderFeed } from "./OrderFeed";

// The store admin I build, shown as a framed window under the hero.
const nav = [
  { label: "Overview", icon: LayoutGrid },
  { label: "Orders", icon: Package, active: true },
  { label: "Inventory", icon: Boxes },
  { label: "Coupons", icon: TicketPercent },
  { label: "Customers", icon: Users },
];

const stats = [
  { label: "Orders today", value: "38" },
  { label: "Revenue", value: "৳52,400" },
  { label: "Fake orders stopped", value: "3", hot: true },
];

export function AdminPreview() {
  return (
    <div className="card p-2 sm:p-2.5">
      <div className="overflow-hidden rounded-[20px] bg-card ring-1 ring-line">
        <div className="flex h-11 items-center gap-1.5 border-b border-line px-4">
          <span className="size-2.5 rounded-full bg-line" aria-hidden />
          <span className="size-2.5 rounded-full bg-line" aria-hidden />
          <span className="size-2.5 rounded-full bg-line" aria-hidden />
          <span className="ml-3 min-w-0 truncate text-[0.8rem] text-muted">amarorganicshop.com/admin</span>
          <span className="ml-auto shrink-0 whitespace-nowrap rounded-md bg-surface px-2 py-0.5 text-[0.72rem] text-muted">Sample data</span>
        </div>

        <div className="grid md:grid-cols-[190px_1fr]">
          <aside className="hidden border-r border-line p-3 md:block" aria-hidden>
            <ul className="flex flex-col gap-0.5 text-[0.88rem]">
              {nav.map(({ label, icon: Icon, active }) => (
                <li
                  key={label}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 ${active ? "bg-surface font-medium text-ink" : "text-muted"}`}
                >
                  <Icon size={15} /> {label}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl bg-leaf/10 p-3 text-[0.8rem] leading-snug text-leaf">
              <ShieldCheck size={15} className="mb-1.5" />
              IP check is on for every new order
            </div>
          </aside>

          <div className="p-3 sm:p-5">
            <dl className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
              {stats.map((s) => (
                <div key={s.label} className={`rounded-xl p-3 ring-1 ${s.hot ? "bg-ember/8 ring-ember/20" : "bg-ground ring-line"}`}>
                  <dt className="text-[0.75rem] leading-tight text-muted sm:text-[0.8rem]">{s.label}</dt>
                  <dd className="mt-1 text-lg font-semibold tabular-nums tracking-tight sm:text-2xl">{s.value}</dd>
                </div>
              ))}
            </dl>
            <OrderFeed />
          </div>
        </div>
      </div>
    </div>
  );
}
