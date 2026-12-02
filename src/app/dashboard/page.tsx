import Link from "next/link";
import { Activity, ArrowRight, Bell, CalendarDays, Clock3, FileUp, MapPin, Trophy } from "lucide-react";
import { AnnouncementCard } from "@/components/dashboard/announcement-card";
import { ProfileSummary } from "@/components/dashboard/profile-summary";
import { QuickLinkCard } from "@/components/dashboard/quick-link-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { WelcomePanel } from "@/components/dashboard/welcome-panel";
import { Button } from "@/components/ui/button";
import { announcements } from "@/lib/mock-data";
import { eventDetails, getDaysUntilEvent, getEventStatus } from "@/lib/event";

export default function DashboardPage() {
  const days = getDaysUntilEvent();
  const status = getEventStatus();
  return (
    <div className="dashboard-page">
      <div className="dashboard-welcome-row"><WelcomePanel /><div className="welcome-chip"><span className="welcome-chip-icon"><Activity size={18} /></span><span><small>EVENT STATUS</small><strong><i /> {status}</strong></span></div></div>
      <ProfileSummary />
      <div className="dashboard-stat-grid"><StatCard label="COUNTDOWN" value={`${days} days`} detail="Until 14 December 2026" icon={Clock3} /><StatCard label="EVENT DATES" value="14–15 Dec" detail={eventDetails.format} icon={CalendarDays} accent="violet" /><StatCard label="VENUE" value={eventDetails.venue} detail="Vellore Institute of Technology, Chennai" icon={MapPin} accent="green" /><StatCard label="PRIZE POOL" value={eventDetails.prizePool} detail="Health Tech-A-Thon 2026" icon={Trophy} accent="gold" /></div>
      <div className="dashboard-columns">
        <section className="dashboard-section-block"><div className="dashboard-section-heading"><div><span className="meta-kicker">YOUR NEXT STEPS</span><h2>Explore the event</h2></div><Link className="subtle-link" href="/dashboard/home">View event home <ArrowRight size={14} /></Link></div><div className="quick-link-grid"><QuickLinkCard href="/dashboard/about" title="About & Announcements" description="Event details and updates" icon={Bell} tone="violet" /><QuickLinkCard href="/dashboard/problems" title="Problem Statements" description="Browse five challenge domains" icon={Activity} tone="cyan" /><QuickLinkCard href="/dashboard/submission" title="PPT Submission" description="Preview the submission form" icon={FileUp} tone="green" /></div></section>
        <section className="dashboard-section-block"><div className="dashboard-section-heading"><div><span className="meta-kicker">LATEST UPDATE</span><h2>Announcements</h2></div><Link className="icon-link" href="/dashboard/about" aria-label="See all announcements"><ArrowRight size={16} /></Link></div><AnnouncementCard announcement={announcements[0]} compact /></section>
      </div>
      <div className="submission-status-card"><div className="submission-status-icon"><FileUp size={18} /></div><div><span className="meta-kicker">PPT SUBMISSION</span><h3>No submission in this preview</h3><p>Submission details are not saved in Phase 1.</p></div><Button asChild variant="outline" size="sm"><Link href="/dashboard/submission">Open submission page <ArrowRight size={14} /></Link></Button></div>
      <div className="dashboard-footer-note">All participant information on this page is mock demo content.</div>
    </div>
  );
}
