"use client";

import * as React from "react";
import { BottomNav } from "../components/BottomNav";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

const emergencyByCountry = [
  { id: "US", label: "United States", emergency: "911" },
  { id: "UK", label: "United Kingdom", emergency: "999" },
  { id: "EU", label: "European Union", emergency: "112" },
  { id: "CN", label: "China", emergency: "110 / 120" },
  { id: "JP", label: "Japan", emergency: "119 / 110" },
] as const;

const mockHospitals = [
  {
    id: 1,
    name: "Central Medical Hospital",
    address: "123 Health Ave, Springfield",
    distance: "2.5 km away",
    phone: "+1-555-0001",
  },
  {
    id: 2,
    name: "Riverside Clinic",
    address: "88 River Rd, Springfield",
    distance: "4.1 km away",
    phone: "+1-555-0004",
  },
  {
    id: 3,
    name: "Northside Health",
    address: "12 North St, Springfield",
    distance: "5.2 km away",
    phone: "+1-555-0007",
  },
] as const;

const mockPolice = [
  {
    id: 1,
    name: "Main Police Department",
    address: "456 Law St, Springfield",
    distance: "1.8 km away",
    phone: "+1-555-0002",
  },
  {
    id: 2,
    name: "West Precinct",
    address: "9 West Ave, Springfield",
    distance: "3.2 km away",
    phone: "+1-555-0012",
  },
] as const;

function telLink(number: string) {
  const digits = number.replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}

function mapsLink(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

type PlaceRow = {
  id: number;
  name: string;
  address: string;
  distance: string;
  phone: string;
};

function ListCard({
  title,
  items,
}: {
  title: string;
  items: readonly PlaceRow[];
}) {
  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold tracking-tight text-gray-700">{title}</div>
      <div className="space-y-3">
        {items.map((i) => (
          <Card key={i.id}>
            <CardBody className="p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold tracking-tight">{i.name}</div>
                  <div className="mt-1 text-sm text-gray-600">{i.address}</div>
                  <div className="mt-1 text-xs text-gray-500">{i.distance}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  className="rounded-2xl bg-muted px-3 py-3 text-center text-xs font-semibold ring-1 ring-border"
                  href={telLink(i.phone)}
                >
                  Call
                </a>
                <a
                  className="rounded-2xl bg-muted px-3 py-3 text-center text-xs font-semibold ring-1 ring-border"
                  href={mapsLink(i.address)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Directions
                </a>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function SOSPage() {
  type CountryId = (typeof emergencyByCountry)[number]["id"];
  const [country, setCountry] = React.useState<CountryId>("US");
  const [updatedAt, setUpdatedAt] = React.useState<Date>(new Date());
  const [minutesAgo, setMinutesAgo] = React.useState(1);

  React.useEffect(() => {
    const update = () => {
      setMinutesAgo(
        Math.max(1, Math.round((Date.now() - updatedAt.getTime()) / 60000)),
      );
    };
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, [updatedAt]);

  const emergency = emergencyByCountry.find((c) => c.id === country)?.emergency ?? "112";

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-lg font-semibold tracking-tight">Emergency Support</div>
            <div className="mt-1 text-xs text-gray-500">
              Prototype data · Last updated {minutesAgo} min ago
            </div>
          </div>
          <button
            type="button"
            className="rounded-full bg-muted px-3 py-2 text-sm font-semibold ring-1 ring-border"
            onClick={() => setUpdatedAt(new Date())}
          >
            Refresh
          </button>
        </div>

        <div className="mt-4">
          <Card>
            <CardBody className="p-4 space-y-3">
              <div className="text-sm font-semibold tracking-tight">Region</div>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value as CountryId)}
                className="h-12 w-full rounded-2xl bg-background px-3 text-sm ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-rs-coral/35"
              >
                {emergencyByCountry.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </CardBody>
          </Card>
        </div>

        <div className="mt-4 space-y-3">
          <a
            className="block rounded-2xl bg-red-50 px-4 py-5 text-center shadow-sm ring-1 ring-red-200"
            href={telLink(emergency)}
          >
            <div className="text-sm font-semibold tracking-tight text-red-700">
              ☎ Call emergency ({emergency})
            </div>
            <div className="mt-1 text-xs text-red-700/80">
              This will open your phone dialer
            </div>
          </a>

          <Button
            className="w-full bg-rs-rose hover:brightness-95 focus-visible:ring-rs-rose/30"
            onClick={() => alert("Mock: Location shared with trusted contacts.")}
          >
            📍 Share my location with trusted contacts
          </Button>
        </div>

        <div className="mt-6 space-y-6">
          <ListCard title="Nearby hospitals" items={mockHospitals} />
          <ListCard title="Nearby police stations" items={mockPolice} />
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

