import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { AGE_GROUPS } from "../../data/categories";
import { AgeGroupId, ComingSoonTeaser } from "../../types/store";

interface NotifyModalProps {
  teaser: ComingSoonTeaser | null;
  onClose: () => void;
}

export function NotifyModal({ teaser, onClose }: NotifyModalProps) {
  const { addSignup } = useStore();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [interests, setInterests] = useState<AgeGroupId[]>([]);
  const [error, setError] = useState("");
  const [submittedState, setSubmittedState] = useState<"idle" | "success" | "duplicate">("idle");

  useEffect(() => {
    if (teaser) {
      setInterests(teaser.ageGroups);
      setError("");
      setSubmittedState("idle");
    }
  }, [teaser]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && teaser) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [teaser, onClose]);

  const toggleAge = (id: AgeGroupId) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teaser) return;

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!contact.trim() || contact.trim().length < 5) {
      setError("Please enter a phone number or email address.");
      return;
    }

    setError("");
    const result = addSignup({
      name: name.trim(),
      contact: contact.trim(),
      interests,
      teaserId: teaser.id,
      teaserTitle: teaser.title,
    });

    if (result.duplicate) {
      setSubmittedState("duplicate");
      return;
    }

    setSubmittedState("success");
    try {
      const confetti = (await import("canvas-confetti")).default;
      confetti({
        particleCount: 35,
        spread: 55,
        origin: { y: 0.65 },
        colors: ["#7D1938", "#E9A119", "#2F6FC6", "#237A33"],
      });
    } catch {
      // Ignore
    }
  };

  return (
    <AnimatePresence>
      {teaser && (
        <div
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Notify me about ${teaser.title}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[var(--ink)]/35"
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="relative z-10 w-full sm:max-w-md rounded-t-md sm:rounded-md bg-[var(--surface)] border border-[var(--line)] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center text-[var(--ink-soft)] hover:text-[var(--ink)]"
            >
              <X className="w-4 h-4" />
            </button>

            {submittedState !== "idle" ? (
              <div className="py-6 text-center space-y-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--burgundy)]">
                  Early Access List (Demo)
                </span>
                <h3 className="font-display text-2xl font-medium text-[var(--ink)]">
                  {submittedState === "success"
                    ? "You're on the list"
                    : "Already registered"}
                </h3>
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                  {submittedState === "success"
                    ? `Your interest in "${teaser.title}" has been recorded locally in this preview.`
                    : `This contact is already saved for "${teaser.title}".`}
                </p>
                <button type="button" onClick={onClose} className="btn-primary mt-2">
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--burgundy)]">
                    Notify Me (Demo)
                  </span>
                  <h3 className="font-display text-xl font-medium text-[var(--ink)] mt-1">
                    {teaser.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-soft)]">
                    Leave your contact details to be notified when this drop arrives.
                  </p>
                </div>

                <div>
                  <label htmlFor="notify-name" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                    Name
                  </label>
                  <input
                    id="notify-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Namukasa"
                    className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                  />
                </div>

                <div>
                  <label htmlFor="notify-contact" className="block text-xs font-medium text-[var(--ink)] mb-1.5">
                    Phone or Email
                  </label>
                  <input
                    id="notify-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="07XX XXX XXX or email@example.com"
                    className="w-full rounded-sm border border-[var(--line)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:outline-none focus:border-[var(--burgundy)]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[var(--ink)] mb-2">
                    Preferred Ages
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {AGE_GROUPS.map((age) => {
                      const active = interests.includes(age.id);
                      return (
                        <button
                          key={age.id}
                          type="button"
                          onClick={() => toggleAge(age.id)}
                          className={`rounded-sm px-2.5 py-1 text-xs font-medium border transition-colors ${
                            active
                              ? "bg-[var(--burgundy)] text-white border-[var(--burgundy)]"
                              : "bg-[var(--ivory)] text-[var(--ink)] border-[var(--line)]"
                          }`}
                        >
                          {age.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-medium text-[var(--red)]" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn-primary w-full">
                  Join Early Access List
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
