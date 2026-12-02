import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & { tone?: "cyan" | "muted" | "violet" | "green" | "gold" | "pink" };

const tones = {
  cyan: "border-cyan-300/20 bg-cyan-300/[0.09] text-cyan-100",
  muted: "border-white/10 bg-white/[0.04] text-slate-300",
  violet: "border-violet-300/20 bg-violet-300/[0.09] text-violet-100",
  green: "border-emerald-300/20 bg-emerald-300/[0.08] text-emerald-100",
  gold: "border-amber-300/20 bg-amber-300/[0.08] text-amber-100",
  pink: "border-pink-300/20 bg-pink-300/[0.08] text-pink-100",
};

export function Badge({ className, tone = "muted", ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.12em]", tones[tone], className)} {...props} />;
}
