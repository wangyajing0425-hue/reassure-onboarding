"use client";

import * as React from "react";

type Status = "safe" | "pending";

export function StatusCard({
  initials,
  name,
  line,
  status,
}: {
  initials: string;
  name: string;
  line: string;
  status: Status;
}) {
  return (
    <div className="w-40 shrink-0 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-sm font-semibold">
          {initials}
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold tracking-tight">
            {name}
          </div>
          <div className="truncate text-xs text-gray-500">{line}</div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="text-xs font-semibold tracking-tight text-gray-600">
          {status === "safe" ? "Safe" : "Pending"}
        </div>
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            status === "safe" ? "bg-green-500" : "bg-orange-400"
          }`}
          aria-hidden
        />
      </div>
    </div>
  );
}

