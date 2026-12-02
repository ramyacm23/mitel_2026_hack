import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

export function QuickLinkCard({ href, title, description, icon: Icon, tone = "cyan" }: { href: string; title: string; description: string; icon: LucideIcon; tone?: "cyan" | "violet" | "green" | "gold" }) {
  return <Link href={href} className="quick-link-wrap"><Card className={`quick-link-card quick-${tone}`}><span className="quick-link-icon"><Icon size={18} /></span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={15} className="quick-link-arrow" /></Card></Link>;
}
