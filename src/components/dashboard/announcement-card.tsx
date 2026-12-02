import { ArrowUpRight, Pin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Announcement } from "@/types";

export function AnnouncementCard({ announcement, compact = false }: { announcement: Announcement; compact?: boolean }) {
  return (
    <Card className={compact ? "announcement-card announcement-card-compact" : "announcement-card"}>
      <div className="announcement-top"><Badge tone={announcement.category === "Event update" ? "cyan" : "muted"}>{announcement.category}</Badge>{announcement.pinned ? <span className="pinned-label"><Pin size={12} /> PINNED</span> : null}</div>
      <h3>{announcement.title}</h3>
      <p>{announcement.body}</p>
      <div className="announcement-footer"><span>{announcement.date}</span><ArrowUpRight size={14} /></div>
    </Card>
  );
}
