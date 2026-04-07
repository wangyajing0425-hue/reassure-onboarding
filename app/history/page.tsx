"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardBody } from "../components/ui/Card";

const items = [
  { id: 1, icon: "✅", title: "Auto check-in", desc: "Safe · Arrived Home", time: "2h ago" },
  { id: 2, icon: "⚠️", title: "Check-in requested", desc: "No movement detected", time: "Yesterday" },
  { id: 3, icon: "✅", title: "Mom checked in", desc: "Safe", time: "2d ago" },
];

export default function HistoryPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <button
          type="button"
          className="rounded-full bg-muted px-3 py-2 text-sm font-semibold ring-1 ring-border"
          onClick={() => router.push("/settings")}
        >
          ← Back
        </button>

        <div className="mt-4 text-lg font-semibold tracking-tight">History</div>

        <div className="mt-4 space-y-3">
          {items.map((i) => (
            <Card key={i.id}>
              <CardBody className="p-4">
                <div className="flex items-start gap-3">
                  <div className="text-xl">{i.icon}</div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold tracking-tight">{i.title}</div>
                    <div className="text-sm text-gray-600">{i.desc}</div>
                    <div className="mt-1 text-xs text-gray-500">{i.time}</div>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

