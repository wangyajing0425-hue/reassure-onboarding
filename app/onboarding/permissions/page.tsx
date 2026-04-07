"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { StepDots } from "../components/StepDots";
import { Card, CardBody } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Toggle } from "../../components/ui/Toggle";

export default function OnboardingPermissionsPage() {
  const router = useRouter();
  const [notifs, setNotifs] = React.useState(true);
  const [health, setHealth] = React.useState(false);
  const [watch, setWatch] = React.useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="rounded-full bg-muted px-3 py-2 text-sm font-semibold ring-1 ring-border"
            onClick={() => router.push("/onboarding/safezone")}
          >
            ← Back
          </button>
          <StepDots step={3} />
        </div>

        <div className="mt-5">
          <div className="text-lg font-semibold tracking-tight">Permissions</div>
        </div>

        <div className="mt-4 space-y-3">
          <Card>
            <CardBody className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="text-xl">📍</div>
                  <div>
                    <div className="text-sm font-semibold tracking-tight">Location</div>
                    <div className="text-sm text-gray-600">
                      For Safe Zone detection
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold ring-1 ring-border">
                  Required
                </span>
              </div>
            </CardBody>
          </Card>

          <Toggle
            checked={notifs}
            onChange={setNotifs}
            label="🔔 Notifications"
            description="To alert your contacts"
          />

          <Toggle
            checked={health}
            onChange={setHealth}
            label="🏃 Health & Activity"
            description="Improve anomaly detection (optional)"
          />

          <Toggle
            checked={watch}
            onChange={setWatch}
            label="⌚ Apple Watch"
            description="Fall & heart rate detection (optional)"
          />
        </div>

        <div className="mt-6">
          <Button className="w-full" onClick={() => router.push("/home")}>
            Done — Start Using ReaSure
          </Button>
        </div>
      </div>
    </div>
  );
}

