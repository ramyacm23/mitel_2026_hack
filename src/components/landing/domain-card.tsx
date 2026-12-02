import { Activity, Accessibility, Building2, Globe2, Pill, Radio, type LucideIcon } from "lucide-react";
import type { Domain } from "@/types";
import { Card } from "@/components/ui/card";

const icons: Record<Domain["icon"], LucideIcon> = {
  hospital: Building2,
  patient: Accessibility,
  monitor: Activity,
  public: Globe2,
  medication: Pill,
};

export function DomainCard({ domain, index }: { domain: Domain; index?: number }) {
  const Icon = icons[domain.icon];
  return (
    <Card className={`domain-card domain-${domain.accent}`}>
      <div className="domain-card-top"><span className="domain-icon"><Icon size={19} strokeWidth={1.7} /></span><span className="domain-number">0{index ?? 1}</span></div>
      <h3>{domain.title}</h3>
      <p>{domain.description}</p>
      <span className="domain-signal"><Radio size={13} /> INNOVATION DOMAIN</span>
    </Card>
  );
}
