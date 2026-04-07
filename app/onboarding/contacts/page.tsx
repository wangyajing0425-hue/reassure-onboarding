"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { StepDots } from "../components/StepDots";
import { Card, CardBody } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input, Label } from "../../components/ui/Field";

type ContactMethod = "phone" | "email";

type Contact = {
  id: number;
  name: string;
  method: ContactMethod;
  phoneCountryCode: string;
  phoneNumber: string;
  email: string;
  tags: string[];
};

const countryCodes = [
  { code: "+1", label: "US/CA" },
  { code: "+44", label: "UK" },
  { code: "+49", label: "DE" },
  { code: "+33", label: "FR" },
  { code: "+61", label: "AU" },
  { code: "+81", label: "JP" },
  { code: "+86", label: "CN" },
] as const;

function emailValid(email: string) {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

function MethodSelector({
  method,
  onChange,
}: {
  method: ContactMethod;
  onChange: (m: ContactMethod) => void;
}) {
  return (
    <div className="flex gap-2">
      <button
        type="button"
        onClick={() => onChange("phone")}
        className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold ring-1 transition ${
          method === "phone"
            ? "bg-rs-sand/60 ring-rs-sand/60"
            : "bg-muted ring-border text-gray-700"
        }`}
      >
        Phone
      </button>
      <button
        type="button"
        onClick={() => onChange("email")}
        className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold ring-1 transition ${
          method === "email"
            ? "bg-rs-sand/60 ring-rs-sand/60"
            : "bg-muted ring-border text-gray-700"
        }`}
      >
        Email
      </button>
    </div>
  );
}

function TagEditor({
  tags,
  onChange,
}: {
  tags: string[];
  onChange: (tags: string[]) => void;
}) {
  const [draft, setDraft] = React.useState("");

  const addTag = () => {
    const t = draft.trim();
    if (!t) return;
    if (tags.some((x) => x.toLowerCase() === t.toLowerCase())) {
      setDraft("");
      return;
    }
    onChange([...tags, t]);
    setDraft("");
  };

  const removeTag = (idx: number) => {
    onChange(tags.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-3">
      <div className="text-sm font-semibold tracking-tight">Custom tags</div>
      <div className="flex flex-wrap gap-2">
        {tags.length ? (
          tags.map((t, idx) => (
            <button
              key={`${t}_${idx}`}
              type="button"
              onClick={() => removeTag(idx)}
              className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-xs font-semibold tracking-tight ring-1 ring-border hover:bg-card"
              aria-label={`Remove tag ${t}`}
            >
              {t} <span className="text-gray-500">×</span>
            </button>
          ))
        ) : (
          <div className="text-xs text-gray-500">
            Add tags to control which check-ins they receive.
          </div>
        )}
      </div>
      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="e.g., Family check-ins"
        />
        <Button type="button" variant="secondary" onClick={addTag} disabled={!draft.trim()}>
          Add
        </Button>
      </div>
    </div>
  );
}

export default function OnboardingContactsPage() {
  const router = useRouter();

  // Each contact can be configured independently.
  const [contacts, setContacts] = React.useState<Contact[]>([
    {
      id: 1,
      name: "Mom",
      method: "phone",
      phoneCountryCode: "+1",
      phoneNumber: "5550100",
      email: "",
      tags: ["Family check-ins"],
    },
  ]);

  const addAnother = () => {
    const nextId = Math.max(...contacts.map((c) => c.id)) + 1;
    setContacts((cs) => [
      ...cs,
      {
        id: nextId,
        name: "",
        method: "phone",
        phoneCountryCode: "+1",
        phoneNumber: "",
        email: "",
        tags: [],
      },
    ]);
  };

  const update = (id: number, patch: Partial<Contact>) => {
    setContacts((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const removeContact = (id: number) => {
    if (contacts.length <= 1) return;
    setContacts((cs) => cs.filter((c) => c.id !== id));
  };

  const canNext = contacts.every((c) => {
    if (!c.name.trim()) return false;
    if (c.method === "phone") return c.phoneNumber.trim().length >= 6;
    return emailValid(c.email);
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="rounded-full bg-muted px-3 py-2 text-sm font-semibold ring-1 ring-border"
            onClick={() => router.push("/onboarding")}
          >
            ← Back
          </button>
          <StepDots step={1} />
        </div>

        <div className="mt-5">
          <div className="text-lg font-semibold tracking-tight">
            Who should receive your check-ins?
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {contacts.map((c) => (
            <Card key={c.id} className="relative">
              <CardBody className="p-4 space-y-3 pt-12">
                {contacts.length > 1 ? (
                  <button
                    type="button"
                    className="absolute right-3 top-3 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-gray-700 ring-1 ring-border hover:bg-card"
                    onClick={() => removeContact(c.id)}
                    aria-label={`Delete contact ${c.name || "contact"}`}
                  >
                    Delete
                  </button>
                ) : null}
                <div className="grid gap-2">
                  <Label htmlFor={`name_${c.id}`}>Name</Label>
                  <Input
                    id={`name_${c.id}`}
                    value={c.name}
                    placeholder="e.g., Alex"
                    onChange={(e) => update(c.id, { name: e.target.value })}
                  />
                </div>
                <MethodSelector
                  method={c.method}
                  onChange={(method) => update(c.id, { method })}
                />

                {c.method === "phone" ? (
                  <div className="grid gap-2">
                    <Label htmlFor={`phone_${c.id}`}>Phone Number</Label>
                    <div className="grid grid-cols-3 gap-2">
                      <select
                        id={`cc_${c.id}`}
                        value={c.phoneCountryCode}
                        onChange={(e) => update(c.id, { phoneCountryCode: e.target.value })}
                        className="h-12 w-full rounded-2xl bg-background px-3 text-sm ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-rs-coral/35"
                      >
                        {countryCodes.map((cc) => (
                          <option key={cc.code} value={cc.code}>
                            {cc.code}
                          </option>
                        ))}
                      </select>
                      <div className="col-span-2">
                        <Input
                          id={`phone_${c.id}`}
                          value={c.phoneNumber}
                          inputMode="tel"
                          placeholder="International format"
                          onChange={(e) => update(c.id, { phoneNumber: e.target.value })}
                        />
                      </div>
                    </div>
                    {c.phoneNumber.trim().length === 0 ? (
                      <div className="text-xs font-semibold text-red-600">
                        Phone number is required.
                      </div>
                    ) : c.phoneNumber.trim().length < 6 ? (
                      <div className="text-xs font-semibold text-red-600">
                        Enter a valid phone number.
                      </div>
                    ) : (
                      <div className="text-xs text-gray-500">
                        Use digits; country code is selected above.
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid gap-2">
                    <Label htmlFor={`email_${c.id}`}>Email</Label>
                    <Input
                      id={`email_${c.id}`}
                      value={c.email}
                      placeholder="alex@email.com"
                      inputMode="email"
                      onChange={(e) => update(c.id, { email: e.target.value })}
                    />
                    {!c.email.trim() ? (
                      <div className="text-xs font-semibold text-red-600">
                        Email is required.
                      </div>
                    ) : !emailValid(c.email) ? (
                      <div className="text-xs font-semibold text-red-600">
                        Please enter a valid email address.
                      </div>
                    ) : (
                      <div className="text-xs text-gray-500">
                        We&apos;ll use this for check-in alerts.
                      </div>
                    )}
                  </div>
                )}

                <TagEditor
                  tags={c.tags}
                  onChange={(tags) => update(c.id, { tags })}
                />
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            className="text-sm font-semibold tracking-tight text-rs-rose"
            onClick={addAnother}
          >
            + Add Another
          </button>
          <Button disabled={!canNext} onClick={() => router.push("/onboarding/safezone")}>
            Next →
          </Button>
        </div>
      </div>
    </div>
  );
}

