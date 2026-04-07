export const mockContacts = [
  {
    id: 1,
    name: "Mom",
    initials: "M",
    relation: "Family",
    status: "safe" as const,
    lastSeen: "2h ago",
    tags: [] as string[],
    perms: { routine: true, escalation: true, sos: true },
  },
  {
    id: 2,
    name: "Alex",
    initials: "A",
    relation: "Partner",
    status: "safe" as const,
    lastSeen: "5h ago",
    tags: [] as string[],
    perms: { routine: true, escalation: false, sos: true },
  },
  {
    id: 3,
    name: "Jamie",
    initials: "J",
    relation: "Friend",
    status: "pending" as const,
    lastSeen: "1d ago",
    tags: [] as string[],
    perms: { routine: false, escalation: false, sos: false },
  },
];

export const mockSafeZones = [
  { id: 1, name: "Home", icon: "🏠", radius: "100m", active: true },
  { id: 2, name: "School", icon: "🏫", radius: "200m", active: false },
  { id: 3, name: "Work", icon: "💼", radius: "150m", active: false },
];

export const mockAlerts = [
  {
    id: 1,
    type: "warning" as const,
    title: "Immobility Detected",
    desc: "24h no movement",
    time: "Just now",
    action: "confirm" as const,
  },
  {
    id: 2,
    type: "safe" as const,
    title: "Mom checked in",
    desc: "Safe · Arrived home",
    time: "3h ago",
    action: null,
  },
  {
    id: 3,
    type: "escalation" as const,
    title: "Escalation triggered",
    desc: "Level 1 alert sent",
    time: "Yesterday",
    action: null,
  },
];

