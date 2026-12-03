import React, { useState } from "react";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { SITE } from "../config/site";
import { waLink } from "../lib/whatsapp";

export function ContactPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <div className="pb-6 border-b border-[var(--line)] mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)]">
          Contact Us
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-[var(--ink-soft)] max-w-2xl">
          Reach out directly on WhatsApp or phone for sizing questions, availability, or directions to Shop A13.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                Physical Boutique
              </p>
              <p className="mt-1 text-[var(--ink)] font-medium">{SITE.address}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                Telephone
              </p>
              <a
                href={`tel:${SITE.phoneTel}`}
                className="mt-1 inline-block font-medium text-[var(--burgundy)] hover:underline tabular-nums"
              >
                {SITE.phoneDisplay}
              </a>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                Social
              </p>
              <div className="mt-1 flex flex-col gap-1">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink)] hover:text-[var(--burgundy)]"
                >
                  Instagram · {SITE.instagramHandle}
                </a>
                <a
                  href={SITE.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink)] hover:text-[var(--burgundy)]"
                >
                  TikTok · {SITE.tiktokHandle}
                </a>
              </div>
            </div>

            <p className="text-xs text-[var(--ink-soft)]">{SITE.hoursNote}</p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={waLink(`Hello ${SITE.name}! I have a question about sizing and outfits.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              Message on WhatsApp
            </a>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[var(--surface)] border border-[var(--line)] rounded-md p-6 sm:p-8">
          <h2 className="font-display text-xl font-medium text-[var(--ink)]">
            Send an Inquiry (Demo Form)
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--ink-soft)]">
            For immediate replies, use WhatsApp. Submissions here demonstrate the inquiry form layout.
          </p>

          {sent ? (
            <div className="py-10 text-center space-y-3">
              <h3 className="font-display text-2xl font-medium text-[var(--ink)]">
                Message Preview Recorded
              </h3>
              <p className="text-sm text-[var(--ink-soft)] max-w-md mx-auto">
                Thank you, {name}. In this preview site, messages are simulated locally and not dispatched to a server.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName("");
                  setContact("");
                  setMessage("");
                }}
                className="btn-secondary mt-2"
              >
                Reset Form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-name" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                    Name *
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                  />
                </div>
                <div>
                  <label htmlFor="ct-contact" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                    Phone or Email
                  </label>
                  <input
                    id="ct-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="07XX XXX XXX"
                    className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ct-message" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="ct-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about an outfit, baby age size, or gift wrapping..."
                  className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                />
              </div>

              <button type="submit" className="btn-primary">
                Send Demo Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
