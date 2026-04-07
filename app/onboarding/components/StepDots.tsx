"use client";

import * as React from "react";

export function StepDots({ step }: { step: 1 | 2 | 3 }) {
  return (
    <div className="flex items-center gap-2">
      {[1, 2, 3].map((i) => {
        const active = i === step;
        const done = i < step;
        return (
          <span
            key={i}
            className={`h-3 w-3 rounded-full ring-1 ${
              done
                ? "bg-rs-rose ring-rs-rose/40"
                : active
                  ? "bg-rs-sand ring-rs-sand/50"
                  : "bg-muted ring-border"
            }`}
            aria-label={`Step ${i}`}
          />
        );
      })}
      <span className="ml-2 text-xs font-semibold tracking-tight text-gray-500">
        Step {step}/3
      </span>
    </div>
  );
}

