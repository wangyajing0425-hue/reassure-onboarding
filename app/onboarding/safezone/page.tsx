"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { StepDots } from "../components/StepDots";
import { Button } from "../../components/ui/Button";
import { Card, CardBody } from "../../components/ui/Card";
import { Input, Label } from "../../components/ui/Field";
import { geocodeAddress } from "../../lib/geocode";

const presets = [
  { key: "home", icon: "🏠", label: "Home" },
  { key: "school", icon: "🏫", label: "School" },
  { key: "work", icon: "💼", label: "Work" },
  { key: "partner", icon: "❤️", label: "Partner's Place" },
  { key: "friend", icon: "👥", label: "Friend's Place" },
] as const;

type SafeZone = {
  id: number;
  labelKey: string;
  label: string;
  icon: string;
  address: string;
  lat: number;
  lng: number;
};

function getPresetByKey(key: string) {
  return presets.find((p) => p.key === key);
}

type GeoState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ok"; lat: number; lng: number; verifiedAddress: string }
  | { status: "error"; message: string };

export default function OnboardingSafeZonePage() {
  const router = useRouter();
  const maxZones = 5;

  const [safeZones, setSafeZones] = React.useState<SafeZone[]>([]);
  const [mode, setMode] = React.useState<"label" | "address" | "done">("label");

  const [labelKey, setLabelKey] = React.useState<string | null>(null);
  const [addressText, setAddressText] = React.useState("");
  const [addressError, setAddressError] = React.useState<string | null>(null);
  const [geo, setGeo] = React.useState<GeoState>({ status: "idle" });

  const currentIndex = safeZones.length; // 0-based
  const currentPreset = labelKey ? getPresetByKey(labelKey) : null;

  React.useEffect(() => {
    if (mode !== "address") return;
    const q = addressText.trim();
    if (!q) {
      setGeo({ status: "idle" });
      return;
    }

    setGeo({ status: "loading" });
    const t = window.setTimeout(async () => {
      try {
        const res = await geocodeAddress(q);
        if (!res) {
          setGeo({
            status: "error",
            message: "Address not found. Please try another address.",
          });
          return;
        }
        setGeo({
          status: "ok",
          verifiedAddress: res.address,
          lat: res.lat,
          lng: res.lng,
        });
      } catch {
        setGeo({
          status: "error",
          message: "Address not found. Please try another address.",
        });
      }
    }, 500);

    return () => window.clearTimeout(t);
  }, [addressText, mode]);

  const canSkip = safeZones.length >= 1 && mode === "label";
  const canNextToAddress = !!labelKey;
  const atMax = safeZones.length >= maxZones;

  const goPermissions = () => router.push("/onboarding/permissions");

  React.useEffect(() => {
    if (safeZones.length >= maxZones) setMode("done");
  }, [safeZones.length]);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-sm px-4 py-6 pb-24">
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="rounded-full bg-muted px-3 py-2 text-sm font-semibold ring-1 ring-border"
            onClick={() => router.push("/onboarding/contacts")}
          >
            ← Back
          </button>
          <StepDots step={2} />
        </div>

        <div className="mt-5 space-y-1">
          <div className="text-lg font-semibold tracking-tight">Set your Safe Zones</div>
          <div className="text-sm text-gray-600">Places where you&apos;re always safe</div>
        </div>

        <div className="mt-4 space-y-3">
          {mode === "done" ? (
            <Card>
              <CardBody className="p-4">
                <div className="text-sm font-semibold tracking-tight">All set</div>
                <div className="mt-2 space-y-2">
                  {safeZones.map((z) => (
                    <div
                      key={z.id}
                      className="flex items-start justify-between gap-3 rounded-2xl bg-background px-4 py-3 ring-1 ring-border"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold tracking-tight">
                          {z.icon} {z.label}
                        </div>
                        <div className="truncate text-xs text-gray-600">
                          {z.address}
                        </div>
                      </div>
                      <div className="shrink-0 text-xs font-semibold text-gray-500">✓</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <Button className="w-full" onClick={goPermissions}>
                    Next →
                  </Button>
                </div>
              </CardBody>
            </Card>
          ) : null}

          {mode === "label" ? (
            <Card>
              <CardBody className="p-4 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold tracking-tight">
                      Safe Zone {safeZones.length + 1} of {maxZones}
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      Choose the label
                    </div>
                  </div>
                  {canSkip ? (
                    <button
                      type="button"
                      className="text-sm font-semibold tracking-tight text-rs-rose"
                      onClick={goPermissions}
                    >
                      Skip
                    </button>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-2">
                  {presets.map((p) => {
                    const active = p.key === labelKey;
                    return (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => setLabelKey(p.key)}
                        className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold tracking-tight ring-1 transition ${
                          active
                            ? "bg-blue-50 text-blue-700 ring-blue-200"
                            : "bg-muted text-gray-700 ring-border"
                        }`}
                      >
                        <span>{p.icon}</span>
                        <span>{p.label}</span>
                        {active ? <span className="ml-1">✓</span> : null}
                      </button>
                    );
                  })}
                </div>

                <div className="text-xs text-gray-500">
                  Auto check-in triggers when you arrive
                </div>

                <div className="pt-2">
                  <Button
                    className="w-full"
                    disabled={!canNextToAddress || atMax}
                    onClick={() => {
                      if (!labelKey) return;
                      setAddressError(null);
                      setMode("address");
                    }}
                  >
                    Next →
                  </Button>
                </div>
              </CardBody>
            </Card>
          ) : null}

          {mode === "address" ? (
            <Card>
              <CardBody className="p-4 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold tracking-tight">
                      Safe Zone {currentIndex + 1} address
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      {currentPreset ? `${currentPreset.icon} ${currentPreset.label}` : ""}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="rounded-full bg-muted px-3 py-2 text-sm font-semibold ring-1 ring-border"
                    onClick={() => {
                      setMode("label");
                      setAddressError(null);
                      setGeo({ status: "idle" });
                    }}
                  >
                    Back
                  </button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={addressText}
                    placeholder="Search address or place name"
                    onChange={(e) => {
                      setAddressText(e.target.value);
                      setAddressError(null);
                    }}
                  />

                  {addressError ? (
                    <div className="text-xs font-semibold text-red-600">{addressError}</div>
                  ) : null}

                  <div className="text-xs text-gray-500">
                    We&apos;ll recognize the location and update the map automatically.
                  </div>
                </div>

                <div className="rounded-2xl bg-gray-200 p-6 text-center ring-1 ring-border">
                  {geo.status === "loading" ? (
                    <div className="text-sm font-semibold tracking-tight text-gray-600">
                      Recognizing location...
                    </div>
                  ) : geo.status === "ok" ? (
                    <div className="space-y-2">
                      <div className="text-sm font-semibold tracking-tight text-gray-700">
                        Map preview
                      </div>
                      <div className="text-xs text-gray-600">{geo.verifiedAddress}</div>
                      <div className="text-xs text-gray-500">
                        {geo.lat.toFixed(5)}, {geo.lng.toFixed(5)}
                      </div>
                      <div className="mt-3 rounded-2xl bg-white/70 px-4 py-6 text-sm font-semibold text-gray-600 ring-1 ring-border">
                        🗺️ Pin set automatically (prototype)
                      </div>
                    </div>
                  ) : geo.status === "error" ? (
                    <div className="text-sm font-semibold tracking-tight text-red-700">
                      {geo.message}
                    </div>
                  ) : (
                    <div className="text-sm font-semibold tracking-tight text-gray-600">
                      Map preview
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <Button
                    className="w-full"
                    onClick={() => {
                      if (!labelKey || !currentPreset) return;
                      const addr = addressText.trim();
                      if (!addr) {
                        setAddressError("Address is required.");
                        return;
                      }
                      if (geo.status !== "ok") {
                        setAddressError("Address not found. Please try another address.");
                        return;
                      }
                      if (
                        safeZones.some(
                          (z) =>
                            z.address.trim().toLowerCase() ===
                            geo.verifiedAddress.trim().toLowerCase(),
                        )
                      ) {
                        setAddressError("This address is already in your Safe Zones.");
                        return;
                      }

                      const next: SafeZone = {
                        id: Date.now(),
                        labelKey,
                        label: currentPreset.label,
                        icon: currentPreset.icon,
                        address: geo.verifiedAddress,
                        lat: geo.lat,
                        lng: geo.lng,
                      };

                      setSafeZones((zs) => [...zs, next]);
                      setLabelKey(null);
                      setAddressText("");
                      setAddressError(null);
                      setGeo({ status: "idle" });
                      setMode(safeZones.length + 1 >= maxZones ? "done" : "label");
                    }}
                  >
                    Confirm Safe Zone ✓
                  </Button>
                </div>
              </CardBody>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}

