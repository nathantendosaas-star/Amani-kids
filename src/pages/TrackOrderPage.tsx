import React, { useEffect, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { EmptyState } from "../components/ui/EmptyState";
import { SITE } from "../config/site";
import { useStore } from "../context/StoreContext";
import { formatDateTime, formatTimeOnly, formatUGX } from "../lib/format";
import {
  formatStatusLabel,
  getOrderStatus,
  getTimelineSteps,
} from "../lib/orders";
import { waLink } from "../lib/whatsapp";

export function TrackOrderPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders, demoSpeed } = useStore();
  const [now, setNow] = useState(() => Date.now());

  const order = orders.find((o) => o.id === orderId);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (!order) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
        <EmptyState
          title="Order not found in this browser"
          description="Demo orders are stored locally in your browser. Open your Orders list or place a demo order."
          actionLabel="View Demo Orders"
          actionTo="/orders"
        />
      </div>
    );
  }

  const steps = getTimelineSteps(order.method, demoSpeed);
  const currentStatus = getOrderStatus(order, demoSpeed, now);
  const currentIndex = steps.findIndex((s) => s.status === currentStatus);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Orders", to: "/orders" },
          { label: order.id },
        ]}
      />

      <div className="bg-[var(--surface)] border border-[var(--line)] rounded-md p-6 sm:p-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--line)]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--burgundy)]">
              Simulated Order Tracking (Demo)
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)] mt-1 tabular-nums">
              Order {order.id}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--ink-soft)] mt-1">
              Placed {formatDateTime(order.createdAt)} · Status:{" "}
              <strong className="text-[var(--ink)]">{formatStatusLabel(currentStatus)}</strong>
            </p>
          </div>

          <a
            href={waLink(
              `Hello ${SITE.name}! Checking on demo order ${order.id} (${order.customer.name}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp self-start"
          >
            <MessageCircle className="w-4 h-4" />
            Message Shop
          </a>
        </div>

        {/* Clean Restrained Timeline */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {steps.map((stepItem, idx) => {
              const reached = idx <= currentIndex;
              const isCurrent = idx === currentIndex;
              const stepTime = order.createdAt + stepItem.offsetSec * 1000;

              return (
                <div
                  key={stepItem.status}
                  className={`border-t-2 pt-3 transition-opacity ${
                    reached
                      ? "border-[var(--burgundy)] opacity-100"
                      : "border-[var(--line)] opacity-50"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                      {reached && <Check className="w-3.5 h-3.5 text-[var(--burgundy)]" />}
                      {stepItem.label}
                    </span>
                    <span className="text-[11px] text-[var(--ink-soft)] tabular-nums">
                      {reached ? formatTimeOnly(stepTime) : "Pending"}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-soft)]">
                    {isCurrent ? `${stepItem.description} (Current)` : stepItem.description}
                  </p>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-[var(--ink-soft)] pt-1">
            Timeline progresses automatically ({demoSpeed}× demo speed) and stays accurate across page refreshes.
          </p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[var(--line)] text-sm">
          <div>
            <h2 className="font-display text-lg font-medium text-[var(--ink)] mb-3">
              Items
            </h2>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.key} className="flex justify-between gap-3">
                  <span className="text-[var(--ink)]">
                    {item.name} ({item.size}) × {item.qty}
                  </span>
                  <span className="font-medium tabular-nums">
                    {formatUGX(item.unitPrice * item.qty)}
                  </span>
                </div>
              ))}
              <div className="pt-2.5 border-t border-[var(--line)] flex justify-between font-semibold text-[var(--ink)]">
                <span>Demo Total</span>
                <span className="tabular-nums">{formatUGX(order.total)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-lg font-medium text-[var(--ink)] mb-3">
              Fulfilment
            </h2>
            <p className="text-[var(--ink-soft)]">
              Customer: <strong className="text-[var(--ink)]">{order.customer.name}</strong> ({order.customer.phone})
            </p>
            <p className="text-[var(--ink-soft)]">
              Destination: <strong className="text-[var(--ink)]">{order.zoneName}</strong>
              {order.address ? ` — ${order.address}` : ""}
            </p>
            <p className="text-[var(--ink-soft)]">
              Payment:{" "}
              <strong className="text-[var(--ink)]">
                {order.payment === "mobile_money"
                  ? "Mobile Money (Demo)"
                  : "Pay on Delivery / Collection (Demo)"}
              </strong>
            </p>
          </div>
        </div>

        <div className="pt-2 flex justify-between items-center text-xs border-t border-[var(--line)]">
          <Link to="/orders" className="font-medium text-[var(--burgundy)] hover:underline">
            All Demo Orders
          </Link>
          <span className="text-[var(--ink-soft)]">Demo Mode · Stored locally</span>
        </div>
      </div>
    </div>
  );
}
