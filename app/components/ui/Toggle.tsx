import * as React from "react";

export function Toggle({
  checked,
  onChange,
  disabled,
  label,
  description,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`w-full rounded-3xl bg-card p-4 text-left ring-1 ring-border transition hover:bg-muted disabled:opacity-50`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm font-semibold tracking-tight">{label}</div>
          {description ? (
            <div className="mt-1 text-sm leading-6 text-rs-ink">
              {description}
            </div>
          ) : null}
        </div>
        <span
          aria-hidden
          className={`mt-0.5 inline-flex h-7 w-12 items-center rounded-full p-1 ring-1 transition ${
            checked
              ? "bg-rs-coral ring-rs-coral/40"
              : "bg-background ring-border"
          }`}
        >
          <span
            className={`h-5 w-5 rounded-full bg-white shadow-sm shadow-black/10 transition ${
              checked ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </span>
      </div>
    </button>
  );
}

