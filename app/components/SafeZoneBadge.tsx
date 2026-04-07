"use client";

import * as React from "react";

export function SafeZoneBadge({
  label,
  active,
}: {
  label: string;
  active: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-tight ring-1 ${
        active
          ? "bg-blue-50 text-blue-700 ring-blue-200"
          : "bg-muted text-rs-ink ring-border"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          active ? "bg-green-500" : "bg-gray-300"
        }`}
        aria-hidden
      />
      {label}
    </span>
  );
}

