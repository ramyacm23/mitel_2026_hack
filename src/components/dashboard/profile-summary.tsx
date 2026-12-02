"use client";

import { useDemoUser } from "@/hooks/use-demo-user";
import { Card } from "@/components/ui/card";

export function ProfileSummary() {
  const user = useDemoUser();
  return <Card className="profile-summary-card"><div className="profile-summary-avatar">{user?.fullName?.slice(0, 1).toUpperCase() ?? "P"}</div><div><span className="meta-kicker">PARTICIPANT PROFILE · DEMO</span><h3>{user?.fullName ?? "Demo participant"}</h3><p>{user?.email ?? "Sign in to preview a profile"}</p></div><span className="profile-state"><i /> PREVIEW</span></Card>;
}
