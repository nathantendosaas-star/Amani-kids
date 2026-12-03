import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { EmptyState } from "../components/ui/EmptyState";
import { useStore } from "../context/StoreContext";
import { formatDateTime, formatUGX } from "../lib/format";
import { formatStatusLabel, getOrderStatus } from "../lib/orders";

export function OrdersPage() {
  const { orders, demoSpeed } = useStore();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Demo Orders" }]} />

      <div className="pb-6 border-b border-[var(--line)]">
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)]">
          Demo Orders
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
          Simulated orders recorded in this browser. Select an order to track its timeline.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="py-12">
          <EmptyState
            title="No demo orders yet"
            description="Add items to your bag and complete the demo checkout to see order tracking."
            actionLabel="Browse Products"
            actionTo="/shop"
          />
        </div>
      ) : (
        <div className="mt-6 divide-y divide-[var(--line)] border-b border-[var(--line)]">
          {orders.map((order) => {
            const status = getOrderStatus(order, demoSpeed, now);
            return (
              <Link
                key={order.id}
                to={`/track/${order.id}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 hover:bg-[var(--surface)] px-2 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-base text-[var(--ink)] tabular-nums">
                      {order.id}
                    </span>
                    <span className="text-xs font-medium text-[var(--burgundy)]">
                      {formatStatusLabel(status)}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-soft)] mt-1">
                    {formatDateTime(order.createdAt)} · {order.items.length} line(s) ·{" "}
                    {order.method === "pickup" ? "Shop Collection" : order.zoneName}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <span className="font-semibold text-sm text-[var(--ink)] tabular-nums">
                    {formatUGX(order.total)}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[var(--ink-soft)]" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
