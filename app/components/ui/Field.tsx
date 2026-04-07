import * as React from "react";

export function Label({
  className = "",
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={`text-sm font-semibold tracking-tight text-foreground ${className}`}
      {...props}
    />
  );
}

export function Hint({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`text-sm leading-6 text-rs-ink ${className}`} {...props} />
  );
}

export function Input({
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`h-12 w-full rounded-2xl bg-background px-4 text-sm ring-1 ring-border placeholder:text-rs-ink/70 focus:outline-none focus:ring-2 focus:ring-rs-coral/35 ${className}`}
      {...props}
    />
  );
}

export function Select({
  className = "",
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={`h-12 w-full rounded-2xl bg-background px-4 text-sm ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-rs-coral/35 ${className}`}
      {...props}
    />
  );
}

export function Divider() {
  return <div className="my-5 h-px w-full bg-border" />;
}

