export const eventDetails = {
  startDate: new Date(2026, 11, 14),
  endDate: new Date(2026, 11, 15),
  startDateLabel: "14 December 2026",
  endDateLabel: "15 December 2026",
  dateLabel: "14–15 December 2026",
  venue: "AB3-001",
  format: "24-Hour Hackathon",
  prizePool: "₹10,000",
  theme: "Connecting Devices | Empowering Healthcare",
};

export function getEventStatus(now = new Date()) {
  const start = new Date(2026, 11, 14);
  const end = new Date(2026, 11, 15, 23, 59, 59);
  if (now < start) return "Upcoming" as const;
  if (now <= end) return "In progress" as const;
  return "Completed" as const;
}

export function getDaysUntilEvent(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(2026, 11, 14);
  return Math.max(0, Math.ceil((start.getTime() - today.getTime()) / 86_400_000));
}
