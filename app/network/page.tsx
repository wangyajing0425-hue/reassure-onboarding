"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { BottomNav } from "../components/BottomNav";
import { Card, CardBody } from "../components/ui/Card";
import { Input } from "../components/ui/Field";
import { mockContacts } from "../lib/mockData";

type PermKey = "routine" | "escalation" | "sos";

type ContactRow = (typeof mockContacts)[number];

function initialsFromName(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "?";
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-muted px-2 py-1 text-[11px] font-semibold ring-1 ring-border">
      {children}
    </span>
  );
}

export default function NetworkPage() {
  const router = useRouter();
  const [q, setQ] = React.useState("");
  const [expandedId, setExpandedId] = React.useState<number | null>(1);
  const [contacts, setContacts] = React.useState<ContactRow[]>(mockContacts);
  const [tagDraftById, setTagDraftById] = React.useState<Record<number, string>>({});

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(q.trim().toLowerCase()),
  );

  const togglePerm = (id: number, key: PermKey) => {
    setContacts((cs) =>
      cs.map((c) =>
        c.id === id ? { ...c, perms: { ...c.perms, [key]: !c.perms[key] } } : c,
      ),
    );
  };

  const addContact = () => {
    const id = Math.max(0, ...contacts.map((c) => c.id)) + 1;
    const name = "New contact";
    const row: ContactRow = {
      id,
      name,
      initials: initialsFromName(name),
      relation: "",
      status: "pending",
      lastSeen: "—",
      tags: [],
      perms: { routine: true, escalation: true, sos: true },
    };
    setContacts((cs) => [...cs, row]);
    setExpandedId(id);
  };

  const deleteContact = (id: number) => {
    if (contacts.length <= 1) return;
    setContacts((cs) => cs.filter((c) => c.id !== id));
    setExpandedId((e) => (e === id ? null : e));
  };

  const addTagToContact = (id: number) => {
    const raw = (tagDraftById[id] ?? "").trim();
    if (!raw) return;
    setContacts((cs) =>
      cs.map((c) => {
        if (c.id !== id) return c;
        if (c.tags.some((t) => t.toLowerCase() === raw.toLowerCase())) return c;
        return { ...c, tags: [...c.tags, raw] };
      }),
    );
    setTagDraftById((m) => ({ ...m, [id]: "" }));
  };

  const removeTagFromContact = (id: number, tag: string) => {
    setContacts((cs) =>
      cs.map((c) =>
        c.id === id ? { ...c, tags: c.tags.filter((t) => t !== tag) } : c,
      ),
    );
  };

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold tracking-tight">Contacts</div>
          <button
            type="button"
            className="text-sm font-semibold tracking-tight text-rs-rose"
            onClick={() => router.push("/home")}
          >
            Home
          </button>
        </div>

        <div className="mt-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search"
            className="h-12 w-full rounded-2xl bg-card px-4 text-sm shadow-sm ring-1 ring-border placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-rs-rose/25"
          />
        </div>

        <div className="mt-4 space-y-3">
          {filtered.map((c) => {
            const open = expandedId === c.id;
            return (
              <Card key={c.id} className="relative">
                <CardBody className={`p-4 ${contacts.length > 1 ? "pt-11" : ""}`}>
                  {contacts.length > 1 ? (
                    <button
                      type="button"
                      className="absolute right-3 top-3 text-xs font-semibold text-red-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteContact(c.id);
                      }}
                      aria-label={`Delete ${c.name}`}
                    >
                      Delete
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setExpandedId((x) => (x === c.id ? null : c.id))}
                    className="flex w-full items-start justify-between gap-3 pr-14 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-sm font-semibold ring-1 ring-border">
                        {c.initials}
                      </div>
                      <div>
                        <div className="text-sm font-semibold tracking-tight">
                          {c.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {c.relation || "—"}
                        </div>
                      </div>
                    </div>

                    <div className="flex max-w-[45%] flex-wrap justify-end gap-1">
                      {c.tags.length ? (
                        c.tags.map((t) => (
                          <Badge key={t}>{t}</Badge>
                        ))
                      ) : (
                        <span className="text-[11px] text-gray-400">No tags</span>
                      )}
                    </div>
                  </button>

                  {open ? (
                    <div className="mt-4 space-y-4">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          Tags
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {c.tags.map((t) => (
                            <span
                              key={t}
                              className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-[11px] font-semibold ring-1 ring-border"
                            >
                              {t}
                              <button
                                type="button"
                                className="text-gray-500 hover:text-gray-800"
                                onClick={() => removeTagFromContact(c.id, t)}
                                aria-label={`Remove tag ${t}`}
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="mt-2 flex gap-2">
                          <Input
                            value={tagDraftById[c.id] ?? ""}
                            onChange={(e) =>
                              setTagDraftById((m) => ({ ...m, [c.id]: e.target.value }))
                            }
                            placeholder="Add tag"
                            className="flex-1"
                          />
                          <button
                            type="button"
                            className="shrink-0 rounded-2xl bg-muted px-4 py-2 text-sm font-semibold ring-1 ring-border"
                            onClick={() => addTagToContact(c.id)}
                          >
                            Add
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => togglePerm(c.id, "routine")}
                          className={`rounded-xl px-3 py-2 text-xs font-semibold ring-1 ${
                            c.perms.routine
                              ? "bg-rs-sand/60 ring-rs-sand/60"
                              : "bg-muted ring-border text-gray-600"
                          }`}
                        >
                          Routine
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePerm(c.id, "escalation")}
                          className={`rounded-xl px-3 py-2 text-xs font-semibold ring-1 ${
                            c.perms.escalation
                              ? "bg-rs-sand/60 ring-rs-sand/60"
                              : "bg-muted ring-border text-gray-600"
                          }`}
                        >
                          Escalation
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePerm(c.id, "sos")}
                          className={`rounded-xl px-3 py-2 text-xs font-semibold ring-1 ${
                            c.perms.sos
                              ? "bg-rs-sand/60 ring-rs-sand/60"
                              : "bg-muted ring-border text-gray-600"
                          }`}
                        >
                          SOS
                        </button>
                      </div>
                    </div>
                  ) : null}
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="fixed bottom-24 right-4 z-40 mx-auto h-12 w-12 rounded-full bg-rs-rose text-white shadow-sm ring-1 ring-rs-rose/40"
        onClick={addContact}
        aria-label="Add Contact"
      >
        +
      </button>

      <BottomNav />
    </div>
  );
}
