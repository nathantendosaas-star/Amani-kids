import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { TentIcon } from "../components/art/BrandArtwork";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { EmptyState } from "../components/ui/EmptyState";
import { SITE } from "../config/site";
import { useStore } from "../context/StoreContext";
import { DELIVERY_ZONES } from "../data/zones";
import { formatUGX } from "../lib/format";
import { generateOrderId } from "../lib/orders";
import { Order, OrderMethod, PaymentMethod } from "../types/store";

type CheckoutStep = 1 | 2 | 3 | 4 | 5;

const STEP_LABELS = [
  { num: 1, label: "Details" },
  { num: 2, label: "Delivery" },
  { num: 3, label: "Payment" },
  { num: 4, label: "Review" },
] as const;

export function CheckoutPage() {
  const { cart, cartSubtotal, placeOrder, clearCart } = useStore();

  const [step, setStep] = useState<CheckoutStep>(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [method, setMethod] = useState<OrderMethod>("delivery");
  const [zoneId, setZoneId] = useState(DELIVERY_ZONES[0].id);
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("mobile_money");
  const [momoPhone, setMomoPhone] = useState("");
  const [demoAck, setDemoAck] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<"idle" | "momo_prompt" | "processing">("idle");
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const selectedZone = useMemo(
    () => DELIVERY_ZONES.find((z) => z.id === zoneId) ?? DELIVERY_ZONES[0],
    [zoneId]
  );

  const deliveryFee = method === "pickup" ? 0 : selectedZone.fee ?? 0;
  const total = cartSubtotal + deliveryFee;

  if (cart.length === 0 && step !== 5) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <Breadcrumbs items={[{ label: "Checkout (Demo)" }]} />
        <EmptyState
          title="Your bag is empty"
          description="Add outfits or accessories to your bag to try the checkout prototype."
          actionLabel="Explore Shop"
          actionTo="/shop"
        />
      </div>
    );
  }

  const validateStep = (targetStep: CheckoutStep): boolean => {
    const next: Record<string, string> = {};
    if (targetStep >= 1) {
      if (!name.trim()) next.name = "Please enter your full name.";
      if (!phone.trim() || phone.replace(/\D/g, "").length < 9) {
        next.phone = "Enter a valid phone number (e.g. 0750 786 685).";
      }
    }
    if (targetStep >= 2) {
      if (method === "delivery" && selectedZone.id !== "other" && !address.trim()) {
        next.address = "Please enter a street or estate name.";
      }
    }
    if (targetStep >= 3) {
      if (payment === "mobile_money" && momoPhone.replace(/\D/g, "").length < 9) {
        next.momoPhone = "Enter a Mobile Money phone number for the simulated prompt.";
      }
    }
    if (targetStep >= 4) {
      if (!demoAck) {
        next.demoAck = "Please confirm that you understand this is a frontend demo preview.";
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(4, s + 1) as CheckoutStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1) as CheckoutStep);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    if (payment === "mobile_money") {
      setPhase("momo_prompt");
      await new Promise((r) => window.setTimeout(r, 1900));
    }
    setPhase("processing");
    await new Promise((r) => window.setTimeout(r, 1100));

    const order: Order = {
      id: generateOrderId(),
      createdAt: Date.now(),
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        notes: notes.trim() || undefined,
      },
      method,
      zoneId: method === "delivery" ? selectedZone.id : undefined,
      zoneName: method === "delivery" ? selectedZone.name : "NSA Mall, Shop A13",
      address: method === "delivery" ? address.trim() : SITE.address,
      landmark: landmark.trim() || undefined,
      payment,
      momoPhone: payment === "mobile_money" ? momoPhone.trim() : undefined,
      items: cart,
      subtotal: cartSubtotal,
      deliveryFee,
      total,
      simulated: true,
    };

    placeOrder(order);
    clearCart();
    setCreatedOrder(order);
    setPhase("idle");
    setStep(5);
    window.scrollTo({ top: 0, behavior: "smooth" });

    try {
      const confetti = (await import("canvas-confetti")).default;
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#7D1938", "#E9A119", "#2F6FC6", "#237A33"],
      });
    } catch {
      // Ignore
    }
  };

  // Stage 5: Confirmation
  if (step === 5 && createdOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-md p-6 sm:p-10 text-center">
          <TentIcon className="w-10 h-10 mx-auto mb-4" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--burgundy)]">
            Simulated Order Confirmation
          </p>
          <h1 className="font-display text-3xl font-medium text-[var(--ink)] mt-2">
            Thank you, {createdOrder.customer.name}
          </h1>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            Demo order reference:{" "}
            <strong className="text-[var(--ink)] tabular-nums">{createdOrder.id}</strong>
          </p>

          <div className="mt-6 border-y border-[var(--line)] py-4 text-left text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-[var(--ink-soft)]">Fulfilment</span>
              <span className="font-medium text-[var(--ink)]">
                {createdOrder.method === "pickup"
                  ? "Pick up at NSA Mall, Shop A13"
                  : `Delivery · ${createdOrder.zoneName}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--ink-soft)]">Payment (Simulated)</span>
              <span className="font-medium text-[var(--ink)]">
                {createdOrder.payment === "mobile_money"
                  ? "Mobile Money (Demo)"
                  : "Pay on Delivery / Collection (Demo)"}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[var(--line)]">
              <span className="font-medium text-[var(--ink)]">Demo Total</span>
              <span className="font-semibold text-[var(--ink)] tabular-nums">
                {formatUGX(createdOrder.total)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to={`/track/${createdOrder.id}`} className="btn-primary">
              Track Order Live (Demo)
            </Link>
            <Link to="/shop" className="btn-secondary">
              Back to Shop
            </Link>
          </div>
          <p className="mt-6 text-xs text-[var(--ink-soft)]">
            Demo mode: no real payment was processed and no physical dispatch was triggered.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Bag", to: "/cart" },
          { label: "Checkout Prototype" },
        ]}
      />

      <div className="pb-6 border-b border-[var(--line)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--burgundy)]">
            Frontend Checkout Prototype · Demo Only
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)] mt-1">
            Checkout
          </h1>
        </div>

        {/* Clean Sequential Step Indicator */}
        <ol className="flex items-center gap-4 sm:gap-6 text-xs">
          {STEP_LABELS.map((item) => {
            const active = step === item.num;
            const completed = step > item.num;
            return (
              <li
                key={item.num}
                className={`pb-1 border-b-2 transition-colors ${
                  active
                    ? "border-[var(--burgundy)] text-[var(--burgundy)] font-semibold"
                    : completed
                    ? "border-[var(--ink)] text-[var(--ink)] font-medium"
                    : "border-transparent text-[var(--ink-soft)]"
                }`}
              >
                {item.num}. {item.label}
              </li>
            );
          })}
        </ol>
      </div>

      {phase !== "idle" ? (
        <div className="max-w-md mx-auto bg-[var(--surface)] border border-[var(--line)] rounded-md p-8 text-center my-14">
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="mx-auto mb-4 flex h-12 w-12 items-center justify-center text-[var(--burgundy)]"
          >
            <Smartphone className="w-8 h-8" strokeWidth={1.5} />
          </motion.div>
          <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
            {phase === "momo_prompt"
              ? "Simulating Mobile Money Prompt..."
              : "Recording Demo Order..."}
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {phase === "momo_prompt"
              ? `Simulating approval prompt to ${momoPhone || phone}. No real payment is charged.`
              : "Preparing your simulated order timeline."}
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-soft)] hover:text-[var(--ink)] mb-5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to previous step
              </button>
            )}

            {/* STAGE 1: Customer Details */}
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  1. Customer Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="co-name" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Grace Nakato"
                      className="w-full rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                    />
                    {errors.name && <p className="mt-1 text-xs text-[var(--red)]">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="co-phone" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                      Phone Number (Uganda) *
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="07XX XXX XXX"
                      className="w-full rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-[var(--red)]">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="co-email" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-notes" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                      Order Notes (Optional)
                    </label>
                    <input
                      id="co-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Gift note or sizing note"
                      className="w-full rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button type="button" onClick={handleNext} className="btn-primary">
                    Continue to Delivery
                  </button>
                </div>
              </div>
            )}

            {/* STAGE 2: Delivery or Collection */}
            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  2. Delivery or Store Collection
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setMethod("delivery")}
                    className={`rounded-sm border p-4 text-left transition-colors ${
                      method === "delivery"
                        ? "border-[var(--burgundy)] bg-[var(--surface)]"
                        : "border-[var(--line)] bg-[var(--ivory)] hover:border-[var(--ink)]"
                    }`}
                  >
                    <p className="text-sm font-semibold text-[var(--ink)]">Kampala Delivery</p>
                    <p className="text-xs text-[var(--ink-soft)] mt-0.5">
                      Simulated delivery zones &amp; fees
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod("pickup")}
                    className={`rounded-sm border p-4 text-left transition-colors ${
                      method === "pickup"
                        ? "border-[var(--burgundy)] bg-[var(--surface)]"
                        : "border-[var(--line)] bg-[var(--ivory)] hover:border-[var(--ink)]"
                    }`}
                  >
                    <p className="text-sm font-semibold text-[var(--ink)]">
                      Collect at NSA Mall, Shop A13
                    </p>
                    <p className="text-xs text-[var(--ink-soft)] mt-0.5">
                      Ntinda-Kiwatule Rd · Free
                    </p>
                  </button>
                </div>

                {method === "delivery" ? (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="co-zone" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                        Delivery Zone (Placeholder Fees)
                      </label>
                      <select
                        id="co-zone"
                        value={zoneId}
                        onChange={(e) => setZoneId(e.target.value)}
                        className="w-full rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                      >
                        {DELIVERY_ZONES.map((z) => (
                          <option key={z.id} value={z.id}>
                            {z.name} — {z.fee !== null ? `${formatUGX(z.fee)} (${z.eta})` : z.eta}
                          </option>
                        ))}
                      </select>
                    </div>

                    {selectedZone.id === "other" ? (
                      <p className="border-l-2 border-[var(--line-strong)] pl-3 text-xs text-[var(--ink-soft)]">
                        Delivery fees outside these sample Kampala zones are confirmed directly via WhatsApp ({SITE.phoneDisplay}).
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="co-address" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                            Street / Estate / Plot *
                          </label>
                          <input
                            id="co-address"
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="e.g. Plot 14, Ntinda Road"
                            className="w-full rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                          />
                          {errors.address && (
                            <p className="mt-1 text-xs text-[var(--red)]">{errors.address}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="co-landmark" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                            Landmark (Optional)
                          </label>
                          <input
                            id="co-landmark"
                            type="text"
                            value={landmark}
                            onChange={(e) => setLandmark(e.target.value)}
                            placeholder="Nearest landmark"
                            className="w-full rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="border-t border-[var(--line)] pt-4 text-sm text-[var(--ink-soft)]">
                    <p className="font-medium text-[var(--ink)]">{SITE.name}</p>
                    <p>{SITE.address}</p>
                  </div>
                )}

                <div className="pt-2">
                  <button type="button" onClick={handleNext} className="btn-primary">
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {/* STAGE 3: Payment Method (Simulated) */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                    3. Payment Method (Simulated)
                  </h2>
                  <p className="text-xs text-[var(--ink-soft)] mt-1">
                    Demo prototype only — no real payment transaction occurs.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPayment("mobile_money")}
                    className={`rounded-sm border p-4 text-left transition-colors ${
                      payment === "mobile_money"
                        ? "border-[var(--burgundy)] bg-[var(--surface)]"
                        : "border-[var(--line)] bg-[var(--ivory)] hover:border-[var(--ink)]"
                    }`}
                  >
                    <p className="text-sm font-semibold text-[var(--ink)]">
                      Mobile Money (Demo)
                    </p>
                    <p className="text-xs text-[var(--ink-soft)] mt-0.5">
                      MTN / Airtel simulated prompt
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPayment("pay_on_delivery")}
                    className={`rounded-sm border p-4 text-left transition-colors ${
                      payment === "pay_on_delivery"
                        ? "border-[var(--burgundy)] bg-[var(--surface)]"
                        : "border-[var(--line)] bg-[var(--ivory)] hover:border-[var(--ink)]"
                    }`}
                  >
                    <p className="text-sm font-semibold text-[var(--ink)]">
                      {method === "pickup" ? "Pay at Collection (Demo)" : "Pay on Delivery (Demo)"}
                    </p>
                    <p className="text-xs text-[var(--ink-soft)] mt-0.5">
                      Simulated confirmation flow
                    </p>
                  </button>
                </div>

                {payment === "mobile_money" && (
                  <div>
                    <label htmlFor="co-momo" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                      Mobile Money Number (Simulated) *
                    </label>
                    <input
                      id="co-momo"
                      type="tel"
                      value={momoPhone}
                      onChange={(e) => setMomoPhone(e.target.value)}
                      placeholder="077X / 075X XXX XXX"
                      className="w-full rounded-sm border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                    />
                    {errors.momoPhone && (
                      <p className="mt-1 text-xs text-[var(--red)]">{errors.momoPhone}</p>
                    )}
                  </div>
                )}

                <div className="pt-2">
                  <button type="button" onClick={handleNext} className="btn-primary">
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* STAGE 4: Order Review */}
            {step === 4 && (
              <form onSubmit={handlePlaceOrder} className="space-y-5">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  4. Review &amp; Confirm
                </h2>

                <div className="bg-[var(--surface)] border border-[var(--line)] rounded-sm p-5 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-soft)]">Customer</span>
                    <span className="font-medium text-[var(--ink)]">
                      {name} · {phone}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-soft)]">Fulfilment</span>
                    <span className="font-medium text-[var(--ink)]">
                      {method === "pickup"
                        ? "Collect at NSA Mall, Shop A13"
                        : `${selectedZone.name}${address ? ` — ${address}` : ""}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--ink-soft)]">Payment</span>
                    <span className="font-medium text-[var(--ink)]">
                      {payment === "mobile_money"
                        ? `Mobile Money Demo (${momoPhone})`
                        : "Pay on Delivery / Collection (Demo)"}
                    </span>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[var(--ink)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={demoAck}
                    onChange={(e) => setDemoAck(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[var(--burgundy)]"
                  />
                  <span>
                    I understand this is a <strong>frontend checkout prototype</strong> — no real payment will be charged.
                  </span>
                </label>
                {errors.demoAck && (
                  <p className="text-xs text-[var(--red)]">{errors.demoAck}</p>
                )}

                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Place Demo Order ({formatUGX(total)})
                </button>
              </form>
            )}
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-5 bg-[var(--surface)] border border-[var(--line)] rounded-md p-6 space-y-5 sticky top-20">
            <h2 className="font-display text-xl font-medium text-[var(--ink)]">
              Bag Summary
            </h2>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-[var(--ink)] truncate">{item.name}</p>
                    <p className="text-xs text-[var(--ink-soft)]">
                      {item.size} × {item.qty}
                    </p>
                  </div>
                  <span className="font-medium text-[var(--ink)] tabular-nums shrink-0">
                    {formatUGX(item.unitPrice * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[var(--line)] pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--ink-soft)]">Subtotal (Demo)</span>
                <span className="tabular-nums font-medium">{formatUGX(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--ink-soft)]">
                  {method === "pickup" ? "Store Collection" : `Delivery (${selectedZone.name})`}
                </span>
                <span className="tabular-nums font-medium">
                  {method === "pickup"
                    ? "Free"
                    : selectedZone.fee !== null
                    ? formatUGX(selectedZone.fee)
                    : "WhatsApp"}
                </span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[var(--line)] text-base">
                <span className="font-medium text-[var(--ink)]">Demo Total</span>
                <span className="font-semibold text-[var(--burgundy)] tabular-nums">
                  {formatUGX(total)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
