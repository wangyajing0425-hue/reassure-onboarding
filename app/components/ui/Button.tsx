import * as React from "react";

type Variant = "primary" | "secondary" | "ghost";

export function Button({
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold tracking-tight transition active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rs-coral/40";

  const variants: Record<Variant, string> = {
    primary:
      "bg-rs-coral text-white shadow-sm shadow-black/5 hover:brightness-[0.98]",
    secondary:
      "bg-card text-foreground ring-1 ring-border shadow-sm shadow-black/5 hover:bg-muted",
    ghost: "bg-transparent text-foreground hover:bg-muted",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}

