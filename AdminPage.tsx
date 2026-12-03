import React, { useState } from "react";
import { ArrowUpRight, Download, Edit3, EyeOff, LogOut, RotateCcw, UploadCloud } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductImage } from "../components/ui/ProductImage";
import { ADMIN_DEMO } from "../config/site";
import { useStore } from "../context/StoreContext";
import { CATEGORIES, getCategoryMeta } from "../data/categories";
import { downloadSignupsCsv } from "../lib/csv";
import { formatDateTime, formatUGX } from "../lib/format";
import { formatStatusLabel, getOrderStatus } from "../lib/orders";
import { CategorySlug, OrderStatus, Product } from "../types/store";

type AdminTab = "products" | "orders" | "signups" | "settings";

export function AdminPage() {
  const {
    liveProducts,
    vaultProducts,
    publishProducts,
    unpublishProducts,
    updateProduct,
    orders,
    setManualOrderStatus,
    signups,
    demoSpeed,
    setDemoSpeed,
    isAdminAuthed,
    setAdminAuthed,
    pushToast,
    resetDemo,
  } = useStore();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState<AdminTab>("products");
  const [productSubTab, setProductSubTab] = useState<"vault" | "live">("vault");
  const [selectedVaultIds, setSelectedVaultIds] = useState<string[]>([]);
  const [publishingState, setPublishingState] = useState<{
    active: boolean;
    progress: number;
    label: string;
  }>({ active: false, progress: 0, label: "" });

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editCategory, setEditCategory] = useState<CategorySlug>("sets");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      username.trim() === ADMIN_DEMO.username &&
      password === ADMIN_DEMO.password
    ) {
      setLoginError("");
      setAdminAuthed(true);
    } else {
      setLoginError("Invalid demo credentials.");
    }
  };

  const runPublishFlow = async (ids: string[]) => {
    if (ids.length === 0) return;
    setPublishingState({ active: true, progress: 25, label: "Uploading images..." });
    await new Promise((r) => window.setTimeout(r, 480));
    setPublishingState({ active: true, progress: 70, label: "Updating catalogue..." });
    await new Promise((r) => window.setTimeout(r, 480));
    setPublishingState({ active: true, progress: 100, label: "Publishing to storefront..." });
    await new Promise((r) => window.setTimeout(r, 320));

    publishProducts(ids);
    setSelectedVaultIds((prev) => prev.filter((id) => !ids.includes(id)));
    setPublishingState({ active: false, progress: 0, label: "" });
    pushToast(
      `Published ${ids.length} ${ids.length === 1 ? "item" : "items"} — now live on the shop`,
      "success"
    );

    try {
      const confetti = (await import("canvas-confetti")).default;
      confetti({
        particleCount: 40,
        spread: 55,
        origin: { y: 0.6 },
        colors: ["#7D1938", "#E9A119", "#2F6FC6", "#237A33"],
      });
    } catch {
      // Ignore
    }
  };

  const toggleSelectVault = (id: string) => {
    setSelectedVaultIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setEditName(product.name);
    setEditPrice(String(product.price));
    setEditCategory(product.category);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const numericPrice = Number(editPrice);
    if (!editName.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) return;
    updateProduct(editingProduct.id, {
      name: editName.trim(),
      price: numericPrice,
      category: editCategory,
    });
    setEditingProduct(null);
  };

  if (!isAdminAuthed) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:py-20">
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-md p-6 sm:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--burgundy)]">
            Store Admin Demo
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)] mt-1">
            Sign In
          </h1>
          <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
            Manage the catalogue vault, simulated orders, and sign-ups in this browser.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="ad-user" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                Username
              </label>
              <input
                id="ad-user"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="ad-pass" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                Password
              </label>
              <input
                id="ad-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm"
              />
            </div>

            {loginError && (
              <p className="text-xs font-medium text-[var(--red)]">{loginError}</p>
            )}

            <button type="submit" className="btn-primary w-full">
              Enter Demo Admin
            </button>
          </form>

          <p className="mt-5 pt-4 border-t border-[var(--line)] text-xs text-[var(--ink-soft)]">
            Demo credentials: <strong>{ADMIN_DEMO.username}</strong> /{" "}
            <strong>{ADMIN_DEMO.password}</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Clean Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[var(--line)]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--burgundy)]">
            Demo Admin · Browser-Local State Only
          </p>
          <h1 className="font-display text-3xl font-medium text-[var(--ink)] mt-1">
            Store Management
          </h1>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          <Link
            to="/shop"
            className="inline-flex items-center gap-1 text-[var(--burgundy)] hover:underline"
          >
            View Storefront <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setAdminAuthed(false)}
            className="inline-flex items-center gap-1 text-[var(--ink-soft)] hover:text-[var(--ink)]"
          >
            <LogOut className="w-3.5 h-3.5" />
            Log out
          </button>
        </div>
      </div>

      {/* Quiet Underline Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-6 border-b border-[var(--line)] text-sm">
        {(
          [
            { id: "products", label: `Catalogue (${liveProducts.length} Live · ${vaultProducts.length} Vault)` },
            { id: "orders", label: `Orders (${orders.length})` },
            { id: "signups", label: `Sign-ups (${signups.length})` },
            { id: "settings", label: "Settings" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`pb-3 border-b-2 transition-colors whitespace-nowrap ${
              tab === item.id
                ? "border-[var(--burgundy)] text-[var(--burgundy)] font-semibold"
                : "border-transparent text-[var(--ink-soft)] hover:text-[var(--ink)]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Simulated Publishing Progress */}
      {publishingState.active && (
        <div className="bg-[var(--surface)] border border-[var(--burgundy)] rounded-sm p-4 space-y-2">
          <div className="flex justify-between text-xs font-medium text-[var(--burgundy)]">
            <span>{publishingState.label}</span>
            <span className="tabular-nums">{publishingState.progress}%</span>
          </div>
          <div className="h-1 w-full bg-[var(--line)] overflow-hidden">
            <div
              className="h-full bg-[var(--burgundy)] transition-all duration-300"
              style={{ width: `${publishingState.progress}%` }}
            />
          </div>
        </div>
      )}

      {/* TAB: CATALOGUE (VAULT & LIVE) */}
      {tab === "products" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex border border-[var(--line)] rounded-sm bg-[var(--surface)]">
              <button
                type="button"
                onClick={() => setProductSubTab("vault")}
                className={`px-4 py-2 text-xs font-medium transition-colors ${
                  productSubTab === "vault"
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                }`}
              >
                Vault ({vaultProducts.length})
              </button>
              <button
                type="button"
                onClick={() => setProductSubTab("live")}
                className={`px-4 py-2 text-xs font-medium transition-colors ${
                  productSubTab === "live"
                    ? "bg-[var(--ink)] text-white"
                    : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                }`}
              >
                Live ({liveProducts.length})
              </button>
            </div>

            {productSubTab === "vault" && selectedVaultIds.length > 0 && (
              <button
                type="button"
                disabled={publishingState.active}
                onClick={() => runPublishFlow(selectedVaultIds)}
                className="btn-primary"
              >
                <UploadCloud className="w-4 h-4" />
                Publish Selected ({selectedVaultIds.length})
              </button>
            )}
          </div>

          {productSubTab === "vault" ? (
            vaultProducts.length === 0 ? (
              <div className="border-y border-[var(--line)] py-12 text-center">
                <p className="font-display text-xl font-medium text-[var(--ink)]">
                  All vault items are currently live
                </p>
                <p className="mt-1 text-sm text-[var(--ink-soft)]">
                  Unpublish items from the Live tab or restore initial state in Settings.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {vaultProducts.map((product) => {
                  const selected = selectedVaultIds.includes(product.id);
                  return (
                    <div key={product.id} className="flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2 text-xs">
                          <label className="inline-flex items-center gap-2 text-[var(--ink-soft)] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => toggleSelectVault(product.id)}
                              className="h-4 w-4 accent-[var(--burgundy)]"
                            />
                            Select
                          </label>
                          <span className="text-[var(--ink-soft)]">
                            {getCategoryMeta(product.category).shortName}
                          </span>
                        </div>

                        <ProductImage
                          src={product.imageSlots[0]?.path}
                          alt={product.name}
                          aspectRatio="4/5"
                          slotLabel={product.imageSlots[0]?.label ?? product.name}
                        />

                        <h3 className="text-sm font-medium text-[var(--ink)] mt-2.5">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[var(--ink-soft)] mt-0.5 tabular-nums">
                          {product.ageGroups.join(", ")} · {formatUGX(product.price)}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          disabled={publishingState.active}
                          onClick={() => runPublishFlow([product.id])}
                          className="btn-primary flex-1 text-xs py-2"
                        >
                          Publish
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(product)}
                          aria-label={`Edit ${product.name}`}
                          className="flex h-11 w-10 items-center justify-center rounded-sm border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--ink)]"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            <div className="overflow-x-auto bg-[var(--surface)] border border-[var(--line)] rounded-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--line)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-soft)]">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Ages</th>
                    <th className="px-4 py-3">Demo Price</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {liveProducts.map((p) => (
                    <tr key={p.id}>
                      <td className="px-4 py-3 font-medium text-[var(--ink)]">{p.name}</td>
                      <td className="px-4 py-3 text-[var(--ink-soft)]">
                        {getCategoryMeta(p.category).shortName}
                      </td>
                      <td className="px-4 py-3 text-[var(--ink-soft)]">
                        {p.ageGroups.join(", ")}
                      </td>
                      <td className="px-4 py-3 font-medium tabular-nums">
                        {formatUGX(p.price)}
                      </td>
                      <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap text-xs">
                        <button
                          type="button"
                          onClick={() => startEdit(p)}
                          className="font-medium text-[var(--ink)] hover:text-[var(--burgundy)]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            unpublishProducts([p.id]);
                            pushToast(`Moved "${p.name}" back to vault`, "info");
                          }}
                          className="inline-flex items-center gap-1 font-medium text-[var(--ink-soft)] hover:text-[var(--red)]"
                        >
                          <EyeOff className="w-3 h-3" /> Unpublish
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB: ORDERS */}
      {tab === "orders" && (
        <div className="bg-[var(--surface)] border border-[var(--line)] rounded-sm overflow-x-auto">
          {orders.length === 0 ? (
            <div className="p-10 text-center text-sm text-[var(--ink-soft)]">
              No simulated orders placed in this browser yet.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--line)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-soft)]">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Fulfilment</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {orders.map((o) => {
                  const status = getOrderStatus(o, demoSpeed);
                  return (
                    <tr key={o.id}>
                      <td className="px-4 py-3 font-medium tabular-nums">
                        <Link to={`/track/${o.id}`} className="text-[var(--burgundy)] hover:underline">
                          {o.id}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        {o.customer.name} ({o.customer.phone})
                      </td>
                      <td className="px-4 py-3 text-[var(--ink-soft)]">{o.zoneName}</td>
                      <td className="px-4 py-3 font-medium tabular-nums">{formatUGX(o.total)}</td>
                      <td className="px-4 py-3">
                        <select
                          aria-label={`Status for order ${o.id}`}
                          value={o.manualStatus ?? status}
                          onChange={(e) =>
                            setManualOrderStatus(o.id, e.target.value as OrderStatus)
                          }
                          className="rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-2.5 py-1 text-xs font-medium"
                        >
                          <option value="placed">{formatStatusLabel("placed")}</option>
                          <option value="packed">{formatStatusLabel("packed")}</option>
                          <option value="out_for_delivery">
                            {formatStatusLabel("out_for_delivery")}
                          </option>
                          <option value="ready_for_pickup">
                            {formatStatusLabel("ready_for_pickup")}
                          </option>
                          <option value="delivered">{formatStatusLabel("delivered")}</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* TAB: SIGN-UPS */}
      {tab === "signups" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              disabled={signups.length === 0}
              onClick={() => downloadSignupsCsv(signups)}
              className="btn-secondary text-xs py-2"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
          <div className="bg-[var(--surface)] border border-[var(--line)] rounded-sm overflow-x-auto">
            {signups.length === 0 ? (
              <div className="p-10 text-center text-sm text-[var(--ink-soft)]">
                No Coming Soon sign-ups recorded yet.
              </div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--line)] text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-soft)]">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Age Interests</th>
                    <th className="px-4 py-3">Drop</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {signups.map((s) => (
                    <tr key={s.id}>
                      <td className="px-4 py-3 font-medium">{s.name}</td>
                      <td className="px-4 py-3">{s.contact}</td>
                      <td className="px-4 py-3">{s.interests.join(", ") || "—"}</td>
                      <td className="px-4 py-3">{s.teaserTitle}</td>
                      <td className="px-4 py-3 text-xs text-[var(--ink-soft)]">
                        {formatDateTime(s.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* TAB: SETTINGS */}
      {tab === "settings" && (
        <div className="max-w-xl space-y-8">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-medium text-[var(--ink)]">
              Order Timeline Speed
            </h2>
            <p className="text-xs text-[var(--ink-soft)]">
              Control how quickly simulated orders move from Placed to Delivered.
            </p>
            <div className="flex gap-2">
              {[1, 2, 4].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setDemoSpeed(spd)}
                  className={`rounded-sm px-4 py-2 text-xs font-medium border ${
                    demoSpeed === spd
                      ? "bg-[var(--ink)] text-white border-[var(--ink)]"
                      : "bg-[var(--surface)] border-[var(--line)] text-[var(--ink)]"
                  }`}
                >
                  {spd}× Speed
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--line)] space-y-3">
            <h2 className="font-display text-xl font-medium text-[var(--ink)]">
              Reset Demo State
            </h2>
            <p className="text-xs text-[var(--ink-soft)]">
              Restores the original 20 live / 8 vault product split and clears local bag, wishlist, simulated orders, and sign-ups.
            </p>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-2 rounded-sm border border-[var(--red)] px-4 py-2 text-xs font-medium text-[var(--red)] hover:bg-[var(--red-soft)] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restore Initial Demo Data
            </button>
          </div>
        </div>
      )}

      {/* Inline Edit Modal */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-[var(--ink)]/35"
          role="dialog"
          aria-modal="true"
          aria-label="Edit product"
        >
          <form
            onSubmit={saveEdit}
            className="w-full max-w-md rounded-md bg-[var(--surface)] border border-[var(--line)] p-6 space-y-4 shadow-2xl"
          >
            <h3 className="font-display text-xl font-medium text-[var(--ink)]">
              Edit Product
            </h3>
            <div>
              <label htmlFor="ed-name" className="block text-xs font-medium mb-1">
                Product Name
              </label>
              <input
                id="ed-name"
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="ed-price" className="block text-xs font-medium mb-1">
                Demo Price (UGX)
              </label>
              <input
                id="ed-price"
                type="number"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3 py-2 text-sm tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="ed-cat" className="block text-xs font-medium mb-1">
                Department
              </label>
              <select
                id="ed-cat"
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value as CategorySlug)}
                className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="btn-secondary text-xs py-2"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary text-xs py-2">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
