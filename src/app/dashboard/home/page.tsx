import Link from "next/link";
import { Activity, ArrowRight, Bell, FileUp, MapPin, Radio, UsersRound } from "lucide-react";
import { AnnouncementCard } from "@/components/dashboard/announcement-card";
import { PageHeading } from "@/components/dashboard/page-heading";
import { QuickLinkCard } from "@/components/dashboard/quick-link-card";
import { DomainCard } from "@/components/landing/domain-card";
import { EventTimeline } from "@/components/landing/event-timeline";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { announcements, domains } from "@/lib/mock-data";
import { eventDetails, getDaysUntilEvent } from "@/lib/event";
import { siteConfig } from "@/config/site";

export default function DashboardHomePage() {
  return (
    <div className="dashboard-page">
      <PageHeading eyebrow="PARTICIPANT HOME" title={<>A connected future<br /><em>starts with your idea.</em></>} description="Your event overview for Health Tech-A-Thon 2026 at VIT Chennai." action={<Button asChild><Link href="/dashboard/problems">Explore problem statements <ArrowRight size={15} /></Link></Button>} />
      <div className="home-event-overview">
        <Card className="home-countdown-card"><span className="meta-kicker">COUNTDOWN TO THE EVENT</span><strong>{getDaysUntilEvent()}<small>days</small></strong><p>{eventDetails.dateLabel}</p><span className="countdown-caption">Counting down to 14 December 2026</span></Card>
        <Card className="home-event-info"><div className="home-event-info-head"><div><span className="meta-kicker">EVENT INFORMATION</span><h2>HEALTH TECH-A-THON <em>2026</em></h2></div><span className="home-event-mark"><Activity size={20} /></span></div><p className="home-theme">{eventDetails.theme}</p><div className="home-info-grid"><span><Radio size={15} /><small>FORMAT</small><strong>{eventDetails.format}</strong></span><span><MapPin size={15} /><small>VENUE</small><strong>{eventDetails.venue}</strong></span><span><UsersRound size={15} /><small>ORGANISED BY</small><strong>{siteConfig.organiser}</strong></span></div></Card>
      </div>
      <div className="dashboard-section-heading domain-dashboard-heading"><div><span className="meta-kicker">INNOVATION DOMAINS</span><h2>Five ways to explore the theme</h2></div><Link className="subtle-link" href="/dashboard/problems">Browse official problem statements <ArrowRight size={14} /></Link></div>
      <div className="dashboard-domain-grid">{domains.map((domain, index) => <Reveal key={domain.id} delay={index * 0.04}><DomainCard domain={domain} index={index + 1} /></Reveal>)}</div>
      <div className="dashboard-home-bottom">
        <section className="dashboard-section-block"><div className="dashboard-section-heading"><div><span className="meta-kicker">EVENT WINDOW</span><h2>Timeline</h2></div><span className="quiet-tag">14–15 DECEMBER 2026</span></div><Card className="dashboard-timeline-card"><EventTimeline /></Card></section>
        <section className="dashboard-section-block"><div className="dashboard-section-heading"><div><span className="meta-kicker">ANNOUNCEMENTS</span><h2>Latest event update</h2></div><Link className="icon-link" href="/dashboard/about" aria-label="Open announcements"><ArrowRight size={15} /></Link></div>{announcements[0] ? <AnnouncementCard announcement={announcements[0]} compact /> : <Card className="announcement-empty-state"><h3>No announcements yet</h3><p>Event updates will appear here.</p></Card>}<div className="dashboard-quick-stack"><QuickLinkCard href="/dashboard/about" title="About & Announcements" description="Event context and updates" icon={Bell} tone="violet" /><QuickLinkCard href="/dashboard/submission" title="PPT Submission" description="Submit your presentation" icon={FileUp} tone="green" /></div></section>
      </div>
    </div>
  );
}
