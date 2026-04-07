"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { BottomNav } from "../components/BottomNav";
import { Card, CardBody } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Field";
import { mockContacts } from "../lib/mockData";

const initialTags = [
  "🌙 Late Night",
  "🚇 Commuting",
  "✈️ Solo Trip",
  "🤝 Meeting Stranger",
  "📍 New Place",
];

type Level = "safe" | "attention" | "emergency";

export default function CheckInPage() {
  const router = useRouter();
  const [tags, setTags] = React.useState<string[]>(initialTags);
  const [selectedTag, setSelectedTag] = React.useState<string>(initialTags[0]);
  const [tagDraft, setTagDraft] = React.useState("");
  const [level, setLevel] = React.useState<Level>("safe");
  const [shareApproxArea, setShareApproxArea] = React.useState(false);
  const [noteText, setNoteText] = React.useState("");
  const [photoFileName, setPhotoFileName] = React.useState<string | null>(null);
  const [selectedIds, setSelectedIds] = React.useState<number[]>([1, 2]);
  const [sent, setSent] = React.useState(false);

  const toggleTo = (id: number) => {
    setSelectedIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };

  const removeTag = (t: string) => {
    setTags((xs) => xs.filter((x) => x !== t));
    if (selectedTag === t) {
      const next = tags.filter((x) => x !== t)[0] || "";
      setSelectedTag(next);
    }
  };

  const addTag = () => {
    const t = tagDraft.trim();
    if (!t) return;
    if (tags.some((x) => x.toLowerCase() === t.toLowerCase())) {
      setTagDraft("");
      return;
    }
    setTags((xs) => [...xs, t]);
    setSelectedTag(t);
    setTagDraft("");
  };

  const canSend = selectedIds.length > 0 && !!selectedTag;

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="mx-auto w-full max-w-sm px-4 py-6">
        <button
          type="button"
          className="rounded-full bg-muted px-3 py-2 text-sm font-semibold ring-1 ring-border"
          onClick={() => router.push("/home")}
        >
          ← Back
        </button>

        <div className="mt-4 text-lg font-semibold tracking-tight">Check In</div>

        <div className="mt-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {tags.map((t) => {
              const active = t === selectedTag;
              return (
                <div key={t} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedTag(t)}
                    className={`rounded-full px-3 py-2 text-sm font-semibold tracking-tight ring-1 ${
                      active
                        ? "bg-rs-sand/60 ring-rs-sand/60"
                        : "bg-muted ring-border text-gray-700"
                    }`}
                  >
                    {t}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeTag(t);
                    }}
                    className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-background text-xs font-bold ring-1 ring-border"
                    aria-label={`Remove tag ${t}`}
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex gap-2">
            <Input
              value={tagDraft}
              onChange={(e) => setTagDraft(e.target.value)}
              placeholder="Add a tag"
            />
            <Button type="button" variant="secondary" onClick={addTag} disabled={!tagDraft.trim()}>
              Add
            </Button>
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          <button
            type="button"
            onClick={() => setLevel("safe")}
            className={`rounded-2xl p-4 text-left shadow-sm ring-1 ${
              level === "safe"
                ? "bg-green-50 ring-green-200"
                : "bg-card ring-border"
            }`}
          >
            <div className="text-sm font-semibold tracking-tight">✅ Safe</div>
          </button>
          <button
            type="button"
            onClick={() => setLevel("attention")}
            className={`rounded-2xl p-4 text-left shadow-sm ring-1 ${
              level === "attention"
                ? "bg-orange-50 ring-orange-200"
                : "bg-card ring-border"
            }`}
          >
            <div className="text-sm font-semibold tracking-tight">⚠️ Need Attention</div>
          </button>
          <button
            type="button"
            onClick={() => setLevel("emergency")}
            className={`rounded-2xl p-4 text-left shadow-sm ring-1 ${
              level === "emergency"
                ? "bg-red-50 ring-red-200"
                : "bg-card ring-border"
            }`}
          >
            <div className="text-sm font-semibold tracking-tight">🆘 Emergency</div>
          </button>
        </div>

        <div className="mt-4">
          <Card>
            <CardBody className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-2xl bg-muted px-4 py-3 ring-1 ring-border">
                  <div>
                    <div className="text-sm font-semibold tracking-tight">
                      📍 Share approximate location area
                    </div>
                    <div className="text-xs text-gray-500">
                      Optional. Shares an area, not your exact position.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShareApproxArea((v) => !v)}
                    className={`h-7 w-12 rounded-full p-1 ring-1 ${
                      shareApproxArea
                        ? "bg-rs-rose text-white ring-rs-rose/40"
                        : "bg-background ring-border"
                    }`}
                    aria-label="Toggle approximate location"
                  >
                    <span
                      className={`block h-5 w-5 rounded-full bg-white shadow-sm transition ${
                        shareApproxArea ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="rounded-2xl bg-muted px-4 py-3 ring-1 ring-border">
                  <div className="text-sm font-semibold tracking-tight">
                    📷 Attach a photo (optional)
                  </div>
                  <div className="mt-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setPhotoFileName(file ? file.name : null);
                      }}
                    />
                  </div>
                  {photoFileName ? (
                    <div className="mt-2 text-xs font-semibold text-gray-600">
                      Selected: {photoFileName}
                    </div>
                  ) : (
                    <div className="mt-2 text-xs text-gray-500">
                      No photo selected.
                    </div>
                  )}
                </div>

                <div className="rounded-2xl bg-muted px-4 py-3 ring-1 ring-border">
                  <div className="text-sm font-semibold tracking-tight">
                    📝 Leave a note (optional)
                  </div>
                  <textarea
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="mt-2 h-24 w-full resize-none rounded-2xl bg-background p-3 text-sm ring-1 ring-border focus:outline-none focus:ring-2 focus:ring-rs-coral/35"
                    placeholder="Type a message..."
                    maxLength={240}
                  />
                  <div className="mt-1 text-xs text-gray-500">
                    {noteText.trim().length ? `${noteText.trim().length}/240` : "Max 240 characters"}
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="mt-4">
          <div className="text-sm font-semibold tracking-tight text-gray-700">
            Send to
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {mockContacts.map((c) => {
              const active = selectedIds.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggleTo(c.id)}
                  className={`rounded-full px-3 py-2 text-sm font-semibold tracking-tight ring-1 ${
                    active
                      ? "bg-rs-sand/60 ring-rs-sand/60"
                      : "bg-muted ring-border text-gray-700"
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <Button
            className="w-full"
            disabled={!canSend}
            onClick={() => {
              setSent(true);
              setTimeout(() => setSent(false), 1400);
            }}
          >
            Send Check-In ✓
          </Button>
          {sent ? (
            <div className="mt-3 rounded-2xl bg-green-50 px-4 py-3 text-sm font-semibold tracking-tight text-green-700 ring-1 ring-green-200">
              ✓ Sent
              <span className="ml-2 text-xs font-semibold text-green-700/80">
                ({selectedTag})
              </span>
            </div>
          ) : null}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}

