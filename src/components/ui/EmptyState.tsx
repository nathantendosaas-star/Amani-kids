import React from "react";
import { Link } from "react-router-dom";
import { TentIcon } from "../art/BrandArtwork";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="border-y border-[var(--line)] py-14 px-4 text-center max-w-lg mx-auto">
      <div className="mx-auto mb-4 flex justify-center">
        <TentIcon className="w-9 h-9" />
      </div>
      <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
        {title}
      </h2>
      <p className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed max-w-sm mx-auto">
        {description}
      </p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn-primary mt-6">
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button type="button" onClick={onAction} className="btn-primary mt-6">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
