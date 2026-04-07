"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { BottomNav } from "../components/BottomNav";
import { SafetyConfirmModal } from "../components/SafetyConfirmModal";
import { Card, CardBody } from "../components/ui/Card";
import { mockContacts, mockSafeZones } from "../lib/mockData";

export default function HomePage() {
  const router = useRouter();
  const [status, setStatus] = React.useState<"safe" | "pending">("safe");
  const [modalOpen, setModalOpen] = React.useState(false);

  const inSafeZone = mockSafeZones.some((z) => z.active);

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted text-sm font-semibold ring-1 ring-border">
              JJ
            </div>
            <div>
              <div className="text-sm text-gray-500">Hi, Jing</div>
              <div className="text-lg font-semibold tracking-tight">Dashboard</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStatus((s) => (s === "safe" ? "pending" : "safe"))}
            className={`rounded-full px-3 py-1 text-xs font-semibold tracking-tight ring-1 ${
              status === "safe"
                ? "bg-green-50 text-green-700 ring-green-200"
                : "bg-orange-50 text-orange-700 ring-orange-200"
            }`}
          >
            {status === "safe" ? "Safe" : "Pending"}
          </button>
        </div>

        <div className="mt-5">
          <Card>
            <CardBody className="p-5">
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold tracking-tight">
                  Auto Check-In
                </div>
                <button
                  type="button"
                  className="text-xs font-semibold tracking-tight text-rs-rose"
                  onClick={() => setModalOpen(true)}
                >
                  Test prompt
                </button>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${
                    inSafeZone
                      ? "bg-green-50 ring-green-200"
                      : "bg-muted ring-border"
                  }`}
                >
                  <span className="text-2xl">{inSafeZone ? "✓" : "○"}</span>
                </div>
                <div>
                  <div className="text-sm font-semibold tracking-tight">
                    {inSafeZone ? "Safe · Last checked in 2h ago" : "Outside Safe Zone"}
                  </div>
                  <div className="text-sm text-gray-600">
                    {inSafeZone ? "Auto check-in active" : "Soft check-in recommended"}
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-semibold tracking-tight text-gray-700">
              Trusted contacts
            </div>
            <button
              type="button"
              className="text-xs font-semibold tracking-tight text-rs-rose"
              onClick={() => router.push("/network")}
            >
              Manage →
            </button>
          </div>
          <div className="rounded-2xl bg-card shadow-sm ring-1 ring-border overflow-hidden">
            {mockContacts.map((c, idx) => {
              const safe = c.status === "safe";
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => router.push("/network")}
                  className={`w-full px-4 py-3 text-left hover:bg-muted ${
                    idx === 0 ? "" : "border-t border-border"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted text-sm font-semibold ring-1 ring-border">
                      {c.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <div className="truncate text-sm font-semibold tracking-tight">
                          {c.name}
                        </div>
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            safe ? "bg-green-500" : "bg-gray-300"
                          }`}
                          aria-label={safe ? "Safe" : "Unknown"}
                        />
                      </div>
                      <div className="mt-0.5 truncate text-xs text-gray-500">
                        {safe ? "Safe check-in received" : "No recent check-in"} · {c.lastSeen}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-24" />
      </div>

      <SafetyConfirmModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSafe={() => setStatus("safe")}
        onHelp={() => router.push("/checkin")}
      />

      <button
        type="button"
        className="fixed bottom-20 left-1/2 z-40 h-24 w-24 -translate-x-1/2 rounded-full bg-rs-rose/90 text-white shadow-sm ring-1 ring-rs-rose/40 transition active:scale-[0.98]"
        onClick={() => router.push("/checkin")}
        aria-label="Check In"
      >
        <div className="flex h-full w-full flex-col items-center justify-center">
          <div className="text-2xl leading-none">✓</div>
          <div className="mt-1 text-xs font-semibold tracking-tight">Check In</div>
        </div>
      </button>

      <BottomNav />
    </div>
  );
}

