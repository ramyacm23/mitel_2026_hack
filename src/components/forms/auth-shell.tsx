import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Activity, HeartPulse } from "lucide-react";
import { EventMark } from "@/components/layout/public-header";

export function AuthShell({ children, mode }: { children: ReactNode; mode: "login" | "register" }) {
  return (
    <main className="auth-page">
      <div className="auth-ambient auth-ambient-one" /><div className="auth-ambient auth-ambient-two" />
      <div className="auth-topline"><EventMark /><Link className="auth-back" href="/"><ArrowLeft size={14} /> Event overview</Link></div>
      <div className="auth-layout">
        <aside className="auth-promo">
          <span className="auth-promo-kicker"><i /> {mode === "login" ? "PARTICIPANT PORTAL" : "PARTICIPANT PORTAL · DEMO"}</span>
          <h1>Ideas that<br /><em>connect care.</em></h1>
          <p>{mode === "login" ? "Step into the Health Tech-A-Thon 2026 participant portal." : "Step into the Health Tech-A-Thon 2026 participant preview."}</p>
          <div className="auth-promo-visual" aria-hidden="true"><div className="auth-visual-ring"><span><HeartPulse size={35} /></span><i /><i /></div><div className="auth-visual-label"><Activity size={14} /> CONNECTED HEALTH / 2026</div></div>
          <div className="auth-promo-meta"><span>14–15 DECEMBER 2026</span><span>AB3-001 · VIT CHENNAI</span></div>
        </aside>
        <section className="auth-card-wrap">
          <div className="auth-card-heading"><span className="meta-kicker">{mode === "login" ? "WELCOME BACK" : "JOIN THE EVENT"}</span><h2>{mode === "login" ? "Sign in to your portal" : "Create your participant profile"}</h2><p>{mode === "login" ? "Continue to the participant experience." : "Start with your participant details. Team registration can be added in a future phase."}</p></div>
          {mode === "register" ? <div className="demo-notice"><span className="demo-notice-dot" /><p><strong>Demo mode.</strong> This form does not create or store a real participant account.</p></div> : null}
          {children}
          <div className="auth-policy">{mode === "login" ? "Sign in to access the Health Tech-A-Thon 2026 participant portal." : "By continuing, you are previewing a frontend demo for Health Tech-A-Thon 2026."}</div>
        </section>
      </div>
      <div className="auth-footer"><span>HEALTH TECH-A-THON 2026 · VIT CHENNAI</span><span>CONNECTING DEVICES <i /> EMPOWERING HEALTHCARE</span></div>
    </main>
  );
}
