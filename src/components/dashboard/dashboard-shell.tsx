"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Bell, CalendarDays, ChevronDown, ClipboardList, FileUp, Home, LogOut, Menu, X } from "lucide-react";
import { EventMark } from "@/components/layout/public-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";
import { getDaysUntilEvent } from "@/lib/event";
import { createClient } from "@/lib/supabase/client";

const dashboardNav = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "About & Announcements", href: "/dashboard/about", icon: Bell },
  { label: "Problem Statements", href: "/dashboard/problems", icon: ClipboardList },
  { label: "PPT Submission", href: "/dashboard/submission", icon: FileUp },
];

export function DashboardShell({ children, fullName, email }: { children: React.ReactNode; fullName: string; email: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordPending, setPasswordPending] = useState(false);

  const isActive = (href: string) => href === "/dashboard"
    ? pathname === "/dashboard"
    : pathname === href || pathname.startsWith(`${href}/`);

  async function signOut() {
    setAccountOpen(false);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("The passwords do not match.");
      return;
    }

    setPasswordPending(true);
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setPasswordPending(false);
    if (error) {
      toast.error("Could not update password", { description: error.message });
      return;
    }

    setNewPassword("");
    setConfirmPassword("");
    setChangePasswordOpen(false);
    toast.success("Password updated.");
  }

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
          <div className="dashboard-topbar-right"><button className="account-menu-trigger" type="button" aria-expanded={accountOpen} onClick={() => setAccountOpen(!accountOpen)}><span className="account-avatar">{fullName.slice(0, 1).toUpperCase()}</span><span className="account-trigger-name">{fullName}</span><ChevronDown size={14} /></button>
            {accountOpen ? <div className="account-dropdown"><div className="account-dropdown-head"><strong>{fullName}</strong><small>{email}</small></div><div className="account-password-block"><span>Password</span><button type="button" onClick={() => setChangePasswordOpen(!changePasswordOpen)}>{changePasswordOpen ? "Cancel" : "Change password"}</button>{changePasswordOpen ? <form className="account-password-form" onSubmit={updatePassword}><label htmlFor="account-new-password">New password</label><Input id="account-new-password" type="password" autoComplete="new-password" minLength={8} required value={newPassword} onChange={(event) => setNewPassword(event.target.value)} /><label htmlFor="account-confirm-password">Confirm new password</label><Input id="account-confirm-password" type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} /><Button type="submit" size="sm" disabled={passwordPending}>{passwordPending ? "Updating…" : "Update password"}</Button></form> : null}</div><button type="button" onClick={signOut}><LogOut size={15} /> Sign out</button></div> : null}
          </div>
        </header>
        <div className="dashboard-event-link"><Link href="/">Event page</Link></div>
        <main className="dashboard-content">{children}</main>
        <footer className="dashboard-footer"><span>HEALTH TECH-A-THON 2026 <i /> VIT CHENNAI</span><span> {getDaysUntilEvent()} DAYS TO EVENT</span></footer>
      </div>
    </div>
  );
}
