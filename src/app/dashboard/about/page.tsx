import { ArrowUpRight, HeartPulse, Mail, UsersRound } from "lucide-react";
import { AnnouncementCard } from "@/components/dashboard/announcement-card";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { announcements } from "@/lib/mock-data";
import { eventDetails } from "@/lib/event";
import { siteConfig } from "@/config/site";

export default function AboutPage() {
  return (
    <div className="dashboard-page">
      <PageHeading eyebrow="ABOUT & ANNOUNCEMENTS" title={<>The event, the people<br /><em>and what’s next.</em></>} description="Event information from the published brief and the latest announcements."/>
      <section className="about-section" aria-labelledby="about-event-heading">
        <div className="about-section-title"><span className="about-section-icon"><HeartPulse size={18} /></span><div><span className="meta-kicker">01 / ABOUT</span><h2 id="about-event-heading">Health Tech-A-Thon 2026</h2></div></div>
        <div className="about-overview-grid"><Card className="about-overview-card"><p className="about-lead">{siteConfig.name} is a {eventDetails.format.toLowerCase()} at {siteConfig.institution}, organised by {siteConfig.organiser}.</p><p>Its theme is <strong>{eventDetails.theme}</strong>. The event brings engineering disciplines together and encourages multidisciplinary teams to explore healthcare innovation.</p><div className="about-facts"><span><small>DATES</small><strong>{eventDetails.dateLabel}</strong></span><span><small>VENUE</small><strong>{eventDetails.venue}</strong></span><span><small>PRIZE POOL</small><strong>{eventDetails.prizePool}</strong></span></div></Card>
          <Card className="about-objectives-card"><span className="meta-kicker">EVENT OBJECTIVES</span><h3>Connecting ideas to healthcare needs</h3><ul><li>Explore the five broad healthcare innovation domains.</li><li>Encourage multidisciplinary teams across engineering disciplines.</li><li>Apply connected-device thinking to healthcare challenges.</li></ul><Badge tone="cyan">Connecting Devices · Empowering Healthcare</Badge></Card></div>
        <div className="about-organisation-grid"><Card className="about-info-card"><span className="meta-kicker">ORGANISED BY</span><h3>{siteConfig.organiser}</h3><p>{siteConfig.institution}</p></Card><Card className="about-info-card"><span className="meta-kicker">ORGANISING PARTNERS</span><div className="partner-name-list">{siteConfig.partners.map((partner) => <p key={partner}><span />{partner}</p>)}</div></Card><Card className="about-info-card about-sponsor-card"><span className="meta-kicker">SPONSORED BY</span><strong>Mitel</strong></Card></div>
        <div className="about-section-title coordinators-title"><span className="about-section-icon"><UsersRound size={18} /></span><div><span className="meta-kicker">COORDINATORS</span><h2>People behind the event</h2></div></div>
                <div className="about-coordinator-grid">
          <Card className="about-coordinator-card">
            <span className="meta-kicker">FACULTY COORDINATORS · SENSE</span>
            <div className="coord-row"><span className="coord-num">01</span><strong>Dr. Annis Fathima A</strong><Badge tone="cyan">SENSE</Badge></div>
            <div className="coord-row"><span className="coord-num">02</span><strong>Dr. Muthulakshmi S</strong><Badge tone="cyan">SENSE</Badge></div>
            <small>Faculty contact details are not listed in the supplied poster.</small>
          </Card>
          <Card className="about-coordinator-card">
            <span className="meta-kicker">STUDENT COORDINATORS</span>
            <a className="coord-row" href="tel:+916374069411"><span className="coord-num">01</span><strong>Isai Sundaramoorthy</strong><span className="coord-phone">+91 63740 69411 <ArrowUpRight size={13} /></span></a>
            <a className="coord-row" href="tel:+919840884753"><span className="coord-num">02</span><strong>S R Nandha Kishore</strong><span className="coord-phone">+91 98408 84753 <ArrowUpRight size={13} /></span></a>
          </Card>
        </div>
      </section>
      <section className="about-section announcements-section" aria-labelledby="announcements-heading"><div className="about-section-title"><span className="about-section-icon announcement-section-icon"><Mail size={18} /></span><div><span className="meta-kicker">02 / ANNOUNCEMENTS · SAMPLE CONTENT</span><h2 id="announcements-heading">Event updates</h2></div><Badge tone="gold" className="sample-content-badge">Sample content</Badge></div><p className="announcements-intro">These examples are clearly marked as placeholders. Official announcements will replace them when available.</p><div className="announcement-grid">{announcements.map((announcement) => <AnnouncementCard announcement={announcement} key={announcement.id} />)}</div></section>
    </div>
  );
}
