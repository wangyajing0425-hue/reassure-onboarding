"use client";

import * as React from "react";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

export function SafetyConfirmModal({
  open,
  onClose,
  onSafe,
  onHelp,
}: {
  open: boolean;
  onClose: () => void;
  onSafe: () => void;
  onHelp: () => void;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        aria-label="Close modal"
        onClick={onClose}
      />
      <div className="relative mx-auto flex min-h-full max-w-sm items-center justify-center px-4">
        <Card className="w-full p-5">
          <div className="flex flex-col items-center text-center">
            <div className="text-4xl">⚠️</div>
            <div className="mt-3 text-lg font-semibold tracking-tight">
              Are you safe?
            </div>
            <div className="mt-1 text-sm text-gray-600">
              No movement detected for 24 hours
            </div>

            <div className="mt-5 w-full space-y-3">
              <Button
                className="w-full"
                onClick={() => {
                  onSafe();
                  onClose();
                }}
              >
                Yes, I&apos;m Safe ✓
              </Button>
              <Button
                className="w-full bg-red-500 hover:brightness-95 focus-visible:ring-red-500/30"
                onClick={() => {
                  onHelp();
                  onClose();
                }}
              >
                I Need Help 🆘
              </Button>
            </div>

            <div className="mt-4 text-xs text-gray-500">
              Not responding in 2h will alert your contacts
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

