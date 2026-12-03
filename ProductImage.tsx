import React, { useState } from "react";
import { resolveImageUrl } from "../../config/site";

export interface ProductImageProps {
  src?: string;
  alt: string;
  aspectRatio?: "4/5" | "1/1" | "16/9" | "4/3";
  fit?: "cover" | "contain";
  slotLabel?: string;
  className?: string;
  priority?: boolean;
  compact?: boolean;
}

const ASPECT_CLASSES: Record<NonNullable<ProductImageProps["aspectRatio"]>, string> = {
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
};

export function ProductImage({
  src,
  alt,
  aspectRatio = "4/5",
  fit = "cover",
  slotLabel,
  className = "",
  priority = false,
  compact = false,
}: ProductImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const resolvedUrl = resolveImageUrl(src);
  const showPlaceholder = !resolvedUrl || errored;

  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-[var(--surface-subtle)] ${ASPECT_CLASSES[aspectRatio]} ${className}`}
    >
      {showPlaceholder ? (
        <div className={`amani-image-placeholder flex h-full w-full items-end p-4 select-none ${compact ? "justify-center" : "justify-between"}`} aria-label={`Photography not yet available for ${alt}`}>
          {!compact && <span className="amani-image-initial" aria-hidden="true">{(alt || "A").trim().charAt(0).toUpperCase()}</span>}
          <span className="amani-image-caption">{compact ? "AMANI" : (slotLabel || alt)}</span>
        </div>
      ) : (
        <>
          {!loaded && (
            <div
              className="absolute inset-0 bg-[var(--surface-subtle)]"
              aria-hidden="true"
            />
          )}
          <img
            src={resolvedUrl}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`h-full w-full transition-opacity duration-300 ${
              fit === "contain" ? "object-contain p-3 bg-[var(--surface)]" : "object-cover object-top"
            } ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        </>
      )}
    </div>
  );
}
