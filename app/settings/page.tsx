"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { BottomNav } from "../components/BottomNav";
import { Card, CardBody } from "../components/ui/Card";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <div className="text-sm font-semibold tracking-tight text-gray-700">{children}</div>;
}

function Row({
  left,
  right,
  danger,
  onClick,
}: {
  left: React.ReactNode;
  right?: React.ReactNode;
  danger?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between gap-3 rounded-2xl bg-card px-4 py-3 text-left shadow-sm ring-1 ${
        danger ? "ring-red-200" : "ring-border"
      }`}
    >
      <div className={danger ? "text-sm font-semibold text-red-700" : "text-sm font-semibold"}>
        {left}
      </div>
      <div className="text-sm text-gray-500">{right}</div>
    </button>
  );
}

function ToggleRow({
  label,
  value,
  onChange,
  danger,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  danger?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between rounded-2xl bg-card px-4 py-3 shadow-sm ring-1 ${
        danger ? "ring-red-200" : "ring-border"
      }`}
    >
      <div
        className={
          danger
            ? "text-sm font-semibold text-red-700"
            : "text-sm font-semibold"
        }
      >
        {label}
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`h-7 w-12 rounded-full p-1 ring-1 ${
          value
            ? danger
              ? "bg-red-500 ring-red-500/40"
              : "bg-rs-rose ring-rs-rose/40"
            : "bg-background ring-border"
        }`}
      >
        <span
          className={`block h-5 w-5 rounded-full bg-white shadow-sm transition ${
            value ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const router = useRouter();
  const [privacy, setPrivacy] = React.useState<"Low" | "Standard" | "High">("Standard");
  const [immobility, setImmobility] = React.useState(true);
  const [health, setHealth] = React.useState(false);
  const [watch, setWatch] = React.useState(false);
  const [l1, setL1] = React.useState(true);
  const [l2, setL2] = React.useState(true);
  const [l3, setL3] = React.useState(false);

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <div className="text-lg font-semibold tracking-tight">Settings</div>

        <div className="mt-5 space-y-3">
          <SectionTitle>Privacy</SectionTitle>
          <Card>
            <CardBody className="p-4 space-y-3">
              <Row
                left="Default check-in privacy level"
                right={privacy}
                onClick={() =>
                  setPrivacy((p) => (p === "Low" ? "Standard" : p === "Standard" ? "High" : "Low"))
                }
              />
              <Row left="Who can see my Safe Zones" right="Per-contact" onClick={() => router.push("/network")} />
            </CardBody>
          </Card>
        </div>

        <div className="mt-5 space-y-3">
          <SectionTitle>Detection</SectionTitle>
          <Card>
            <CardBody className="p-4 space-y-3">
              <ToggleRow label="Long-time Immobility Detection" value={immobility} onChange={setImmobility} />
              <ToggleRow label="Health & Activity integration" value={health} onChange={setHealth} />
              <ToggleRow label="Apple Watch" value={watch} onChange={setWatch} />
            </CardBody>
          </Card>
        </div>

        <div className="mt-5 space-y-3">
          <SectionTitle>Escalation</SectionTitle>
          <Card>
            <CardBody className="p-4 space-y-3">
              <ToggleRow label="Level 1: Re-notify me" value={l1} onChange={setL1} />
              <ToggleRow label="Level 2: Notify contacts" value={l2} onChange={setL2} />
              <ToggleRow
                label="Level 3: Share precise location"
                value={l3}
                onChange={setL3}
                danger
              />
            </CardBody>
          </Card>
        </div>

        <div className="mt-5 space-y-3">
          <SectionTitle>Account</SectionTitle>
          <Card>
            <CardBody className="p-4 space-y-3">
              <Row left="Manage Trusted Contacts" right="→" onClick={() => router.push("/network")} />
              <Row left="Notification Preferences" right="→" onClick={() => alert("Mock")} />
              <Row left="History" right="→" onClick={() => router.push("/history")} />
              <Row left="Sign Out" right="" onClick={() => router.push("/onboarding")} />
            </CardBody>
          </Card>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

