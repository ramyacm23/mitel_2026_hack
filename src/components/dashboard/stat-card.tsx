import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

export function StatCard({ label, value, detail, icon: Icon, accent = "cyan" }: { label: string; value: string; detail: string; icon: LucideIcon; accent?: string }) {
  return <Card className={`dashboard-stat stat-${accent}`}><div className="stat-card-top"><span>{label}</span><Icon size={17} /></div><strong>{value}</strong><p>{detail}</p></Card>;
}
