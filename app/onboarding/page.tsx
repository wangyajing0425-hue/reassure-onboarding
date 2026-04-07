"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function OnboardingWelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="mx-auto flex min-h-screen w-full max-w-sm flex-col justify-between px-4 py-10">
        <div className="space-y-8">
          <div className="flex flex-col items-center text-center">
            <div className="text-4xl grayscale">🛡️</div>
            <div className="mt-3 text-2xl font-semibold tracking-tight text-gray-900">
              ReaSure
            </div>
          </div>

          <div className="space-y-3">
            <Card>
              <CardBody className="p-4">
                <div className="flex items-center gap-3">
                  <div className="text-xl">🔒</div>
                  <div className="text-sm font-semibold tracking-tight">
                    Auto Safe Zone
                  </div>
                  <div className="ml-auto text-xs text-gray-500">
                    Auto check-in when you arrive
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="p-4">
                <div className="flex items-center gap-3">
                  <div className="text-xl">📍</div>
                  <div className="text-sm font-semibold tracking-tight">
                    Soft Check-In
                  </div>
                  <div className="ml-auto text-xs text-gray-500">
                    Confirm when it matters most
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardBody className="p-4">
                <div className="flex items-center gap-3">
                  <div className="text-xl">🚨</div>
                  <div className="text-sm font-semibold tracking-tight">
                    Smart Escalation
                  </div>
                  <div className="ml-auto text-xs text-gray-500">
                    Escalate if you don’t confirm
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>

        <div className="pt-8">
          <Button className="w-full" onClick={() => router.push("/onboarding/contacts")}>
            Get Started →
          </Button>
        </div>
      </div>
    </div>
  );
}

