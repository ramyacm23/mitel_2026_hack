"use client";

import { useDemoUser } from "@/hooks/use-demo-user";

export function WelcomePanel() {
  const user = useDemoUser();
  const name = user?.fullName?.trim().split(/\s+/)[0] ?? "Participant";
  return <div className="welcome-copy"><p className="eyebrow"><span className="eyebrow-line" />YOUR EVENT SPACE</p><h1>Welcome, <em>{name}.</em></h1><p>Keep an eye on event updates, explore the challenge domains and prepare your presentation.</p></div>;
}
