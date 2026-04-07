"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  React.useEffect(() => {
    router.replace("/onboarding");
  }, [router]);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-sm px-4 py-10">
        <div className="text-sm font-semibold tracking-tight text-gray-600">
          Redirecting…
        </div>
      </div>
    </div>
  );
}
