"use client";

import * as React from "react";
import { BottomNav } from "../components/BottomNav";
import { SafetyConfirmModal } from "../components/SafetyConfirmModal";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { mockAlerts } from "../lib/mockData";

type Tab = "all" | "escalation" | "sos";

function iconFor(type: string) {
  if (type === "warning") return "⚠️";
  if (type === "safe") return "✅";
  return "🚨";
}

export default function AlertsPage() {
  const [tab, setTab] = React.useState<Tab>("all");
  const [modalOpen, setModalOpen] = React.useState(false);

  const filtered = mockAlerts.filter((a) => {
    if (tab === "all") return true;
    if (tab === "escalation") return a.type === "escalation";
    if (tab === "sos") return a.type === "warning";
    return true;
  });

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <div className="text-lg font-semibold tracking-tight">Alert Center</div>

        <div className="mt-4 flex gap-2">
          {[
            { id: "all", label: "All" },
            { id: "escalation", label: "Escalation" },
            { id: "sos", label: "SOS" },
          ].map((t) => {
            const active = tab === (t.id as Tab);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as Tab)}
                className={`rounded-full px-3 py-2 text-sm font-semibold tracking-tight ring-1 ${
                  active
                    ? "bg-rs-sand/60 ring-rs-sand/60"
                    : "bg-muted ring-border text-gray-700"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 space-y-3">
          {filtered.map((a) => (
            <Card key={a.id}>
              <CardBody className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="text-xl">{iconFor(a.type)}</div>
                    <div>
                      <div className="text-sm font-semibold tracking-tight">
                        {a.title}
                      </div>
                      <div className="text-xs text-gray-500">{a.time}</div>
                      <div className="mt-1 text-sm text-gray-600">
                        {a.desc}
                      </div>
                    </div>
                  </div>

                  {a.action === "confirm" ? (
                    <Button
                      variant="secondary"
                      className="h-9 px-3 py-2 text-xs"
                      onClick={() => setModalOpen(true)}
                    >
                      Confirm Safe
                    </Button>
                  ) : null}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>

      <SafetyConfirmModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSafe={() => {}}
        onHelp={() => {}}
      />

      <BottomNav />
    </div>
  );
}

