"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";

type Tab = {
  href: string;
  icon: string;
  label: string;
};

const tabs: Tab[] = [
  { href: "/home", icon: "🏠", label: "Home" },
  { href: "/network", icon: "👥", label: "Contacts" },
  { href: "/checkin", icon: "✅", label: "Check-In" },
  { href: "/sos", icon: "🆘", label: "SOS" },
  { href: "/settings", icon: "⚙️", label: "Settings" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function BottomNav() {
  const pathname = usePathname() || "/";
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="mx-auto w-full max-w-sm px-4 pb-4">
        <div className="rounded-2xl bg-card shadow-sm ring-1 ring-border">
          <div className="grid grid-cols-5">
            {tabs.map((t) => {
              const active = isActive(pathname, t.href);
              return (
                <button
                  key={t.href}
                  type="button"
                  onClick={() => router.push(t.href)}
                  className="px-2 py-3"
                >
                  <div
                    className={`flex flex-col items-center justify-center gap-1 ${
                      active ? "text-rs-rose" : "text-rs-ink"
                    }`}
                  >
                    <div className="text-base leading-none">{t.icon}</div>
                    <div className="text-[11px] font-semibold tracking-tight">
                      {t.label}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

