"use client";

import * as React from "react";
import { BottomNav } from "../components/BottomNav";
import { SafeZoneBadge } from "../components/SafeZoneBadge";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { mockSafeZones } from "../lib/mockData";

export default function SafeZoneManagePage() {
  const inZone = mockSafeZones.find((z) => z.active);
  const [zones] = React.useState(mockSafeZones);

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <div className="text-lg font-semibold tracking-tight">Safe Zones</div>

        {inZone ? (
          <div className="mt-4 rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold tracking-tight text-green-700 ring-1 ring-green-200">
            You&apos;re in {inZone.name} · Auto check-in active
          </div>
        ) : null}

        <div className="mt-4">
          <div className="rounded-2xl bg-gray-200 p-6 text-center shadow-sm ring-1 ring-border">
            <div className="text-3xl text-white/90">🗺️</div>
            <div className="mt-2 text-sm font-semibold tracking-tight text-gray-600">
              Map View
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {zones.map((z) => (
            <Card key={z.id}>
              <CardBody className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="text-xl">{z.icon}</div>
                    <div>
                      <div className="text-sm font-semibold tracking-tight">
                        {z.name}
                      </div>
                      <div className="text-xs text-gray-500">{z.radius}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <SafeZoneBadge label={z.active ? "Active" : "Inactive"} active={z.active} />
                    <button
                      type="button"
                      className="rounded-xl bg-muted px-3 py-2 text-sm ring-1 ring-border"
                      onClick={() => alert("Mock: edit")}
                      aria-label="Edit"
                    >
                      ✏️
                    </button>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-6">
          <Button className="w-full" onClick={() => alert("Mock: Add Safe Zone")}>
            + Add Safe Zone
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

