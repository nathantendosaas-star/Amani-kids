import React from "react";
import { EmptyState } from "../components/ui/EmptyState";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24">
      <EmptyState
        title="Oops, this page went to play"
        description="The page you're looking for isn't here. Head back to the main closet to keep browsing."
        actionLabel="Return Home"
        actionTo="/"
      />
    </div>
  );
}
