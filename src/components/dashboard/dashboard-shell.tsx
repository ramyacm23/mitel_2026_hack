"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Bell, CalendarDays, ChevronDown, CircleHelp, ClipboardList, FileUp, Home, LogOut, Menu, ShieldCheck, X } from "lucide-react";
import { EventMark } from "@/components/layout/public-header";
import { clearDemoUser } from "@/lib/mock-auth";
import { getDaysUntilEvent } from "@/lib/event";
import { useDemoUser } from "@/hooks/use-demo-user";

const dashboardNav = [
  { label: "Home", href: "/dashboard/home", icon: Home },
  { label: "About & Announcements", href: "/dashboard/about", icon: Bell },
  { label: "Problem Statements", href: "/dashboard/problems", icon: ClipboardList },
  { label: "PPT Submission", href: "/dashboard/submission", icon: FileUp },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const user = useDemoUser();

  const isActive = (href: string) => href === "/dashboard/home"
    ? pathname === "/dashboard" || pathname === "/dashboard/home"
    : pathname === href || pathname.startsWith(`${href}/`);

  const signOut = () => {
    clearDemoUser();
    setAccountOpen(false);
    router.push("/login");
  };

  const navContent = (
    <>
      <div className="dashboard-brand"><EventMark compact /><button type="button" className="drawer-close" onClick={() => setDrawerOpen(false)} aria-label="Close navigation"><X size={18} /></button></div>
      <div className="dashboard-event-badge"><span className="dashboard-event-dot" /><div><strong>PARTICIPANT PORTAL</strong><small>Health Tech-A-Thon 2026</small></div></div>
      <p className="dashboard-nav-label">PARTICIPANT SPACE</p>
      <nav className="dashboard-nav" aria-label="Participant navigation">
        {dashboardNav.map(({ label, href, icon: Icon }) => (
          <Link className={isActive(href) ? "dashboard-nav-link active" : "dashboard-nav-link"} href={href} key={href} aria-current={isActive(href) ? "page" : undefined} onClick={() => setDrawerOpen(false)}>
            <Icon size={17} strokeWidth={1.75} /><span>{label}</span>{isActive(href) ? <i /> : null}
          </Link>
        ))}
      </nav>
      <div className="dashboard-sidebar-spacer" />
      <div className="dashboard-sidebar-date"><CalendarDays size={15} /><div><span>EVENT DATES</span><strong>14–15 December 2026</strong></div></div>
      <div className="dashboard-sidebar-help"><CircleHelp size={15} /><span>Need help?<small>Coordinator details on About</small></span></div>
    </>
  );

  return (
    <div className="dashboard-app">
      <aside className={drawerOpen ? "dashboard-sidebar mobile-open" : "dashboard-sidebar"}>{navContent}</aside>
      {drawerOpen ? <button type="button" className="dashboard-drawer-backdrop" aria-label="Close participant navigation" onClick={() => setDrawerOpen(false)} /> : null}
      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <button type="button" className="mobile-menu-trigger dashboard-mobile-menu" aria-label="Open participant navigation" onClick={() => setDrawerOpen(true)}><Menu size={19} /></button>
          <div className="dashboard-breadcrumb"><span>PARTICIPANT PORTAL</span><i>/</i><strong>{pathname.includes("about") ? "About & Announcements" : pathname.includes("problems") ? "Problem Statements" : pathname.includes("submission") ? "PPT Submission" : "Home"}</strong></div>
          <div className="dashboard-topbar-right"><span className="demo-mode-pill"><i /> DEMO MODE</span><button className="account-menu-trigger" type="button" aria-expanded={accountOpen} onClick={() => setAccountOpen(!accountOpen)}><span className="account-avatar">{(user?.fullName ?? "DP").slice(0, 1).toUpperCase()}</span><span className="account-trigger-name">{user?.fullName ?? "Demo participant"}</span><ChevronDown size={14} /></button>
            {accountOpen ? <div className="account-dropdown"><div className="account-dropdown-head"><strong>{user?.fullName ?? "Demo participant"}</strong><small>{user?.email ?? "Preview profile · no account"}</small></div><button type="button" onClick={signOut}><LogOut size={15} /> End demo session</button></div> : null}
          </div>
        </header>
        <div className="dashboard-demo-banner"><ShieldCheck size={16} /><span><strong>Preview environment</strong> — Participant data, announcements and submissions are mock content for Phase 1.</span><Link href="/">Event page</Link></div>
        <main className="dashboard-content">{children}</main>
        <footer className="dashboard-footer"><span>HEALTH TECH-A-THON 2026 <i /> VIT CHENNAI</span><span> {getDaysUntilEvent()} DAYS TO EVENT</span></footer>
      </div>
    </div>
  );
}
