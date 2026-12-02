import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, ExternalLink, Cpu, HeartPulse, Layers3, Trophy, UsersRound } from "lucide-react";
import { PublicLayout } from "@/components/layout/public-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { DomainCard } from "@/components/landing/domain-card";
import { EventTimeline } from "@/components/landing/event-timeline";
import { HeroArtwork } from "@/components/landing/hero-artwork";
import { PosterPreview } from "@/components/landing/poster-preview";
import { eventDetails } from "@/lib/event";
import { domains } from "@/lib/mock-data";
import { siteConfig } from "@/config/site";

const participationNotes = [
  { icon: UsersRound, number: "01", title: "Open to engineering", body: "The hackathon is open to engineering disciplines, with room for different perspectives and skill sets." },
  { icon: Layers3, number: "02", title: "Build across disciplines", body: "Multidisciplinary teams are encouraged to bring hardware, software and healthcare ideas together." },
  { icon: Cpu, number: "03", title: "Start with a real need", body: "Explore connected-device thinking across five broad healthcare innovation domains." },
];

export function LandingPage() {
  return (
    <PublicLayout>
      <section className="hero-section">
        <div className="hero-background-glow" />
        <div className="site-container hero-layout">
          <div className="hero-copy">
            <div className="hero-orgline"><span className="hero-org-dot" /> SCHOOL OF ELECTRONICS ENGINEERING <span className="hero-org-divider" /> VIT CHENNAI</div>
            <Badge tone="cyan" className="hero-badge"><span className="pulse-indicator" /> 24-HOUR HACKATHON</Badge>
            <h1><span>HEALTH</span><span>TECH-A-THON</span><span className="hero-year">2026<span className="year-spark">✳</span></span></h1>
            <p className="hero-tagline">Connecting Devices <span>│</span> Empowering Healthcare</p>
            <p className="hero-description">A 24-hour innovation challenge at VIT Chennai, where engineering disciplines meet healthcare needs.</p>
            <div className="hero-actions">
              <Button asChild size="lg"><Link href="/register">Register / Login <ArrowUpRight size={17} /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/dashboard/problems">Explore problem statements <ArrowRight size={16} /></Link></Button>
            </div>
            <a href="#domains" className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-art-wrap"><HeroArtwork /><div className="hero-art-callout"><span>01</span><div><strong>HEALTH × ENGINEERING</strong><small>Ideas that connect care</small></div></div></div>
          <div className="hero-side-index">HTT <span>—</span> 2026</div>
        </div>
        <div className="hero-meta site-container">
          <div className="hero-meta-item"><span className="meta-kicker">EVENT DATES</span><strong>{eventDetails.dateLabel}</strong></div>
          <div className="hero-meta-item"><span className="meta-kicker">VENUE</span><strong>{eventDetails.venue} <small>· VIT Chennai</small></strong></div>
          <div className="hero-meta-prize"><span className="prize-symbol">₹</span><div><span className="meta-kicker">PRIZE POOL</span><strong>{eventDetails.prizePool}</strong></div><span className="prize-glow" /></div>
        </div>
      </section>

      <div className="organiser-ribbon"><div className="site-container organiser-ribbon-inner"><span>ORGANISED BY</span><strong>{siteConfig.organiser}</strong><i />{siteConfig.partners.map((partner) => <strong key={partner}>{partner}</strong>)}<i /><span>SPONSORED BY</span><strong className="mitel-wordmark">Mitel</strong></div></div>

      <section className="section-block domains-section" id="domains">
        <div className="site-container">
          <Reveal><div className="section-heading-row"><SectionHeading eyebrow="THE CHALLENGE SPACE" title={<>Five domains.<br /><em>One connected future.</em></>} description="Explore broad areas where connected devices and thoughtful engineering can support better healthcare." /><div className="domain-side-note"><HeartPulse size={25} /><span>HEALTHCARE<br />× TECHNOLOGY</span></div></div></Reveal>
          <div className="domain-grid">{domains.map((domain, index) => <Reveal key={domain.id} delay={index * 0.06}><DomainCard domain={domain} index={index + 1} /></Reveal>)}</div>
          <div className="domains-footnote"><span className="footnote-pulse" /> Five broad innovation domains · Multidisciplinary teams encouraged</div>
        </div>
      </section>

      <section className="section-block overview-section" id="about">
        <div className="site-container overview-layout">
          <Reveal className="overview-copy"><SectionHeading eyebrow="ABOUT THE EVENT" title={<>Where device thinking<br /><em>meets better care.</em></>} description="Health Tech-A-Thon 2026 brings engineering disciplines together for a focused 24-hour hackathon around connected healthcare. Explore a healthcare need, collaborate across perspectives and shape an idea into a prototype." />
            <div className="overview-organisers"><p className="meta-kicker">ORGANISED BY</p><h3>{siteConfig.organiser}</h3><p>{siteConfig.institution}</p><div className="overview-partners">{siteConfig.partners.map((partner) => <Badge tone="muted" key={partner}>{partner}</Badge>)}</div></div>
            <div className="overview-sponsor"><span className="sponsor-rule" /> <span>SPONSORED BY</span> <strong>Mitel</strong></div>
          </Reveal>
          <Reveal delay={0.08}><PosterPreview /></Reveal>
        </div>
      </section>

      <section className="participate-section">
        <div className="site-container participate-layout">
          <Reveal><SectionHeading eyebrow="WHY PARTICIPATE" title={<>Bring your discipline.<br /><em>Build something useful.</em></>} description="Healthcare challenges benefit from many kinds of engineering. Bring your perspective and collaborate across disciplines." /></Reveal>
          <div className="participation-list">{participationNotes.map((item, index) => { const Icon = item.icon; return <Reveal key={item.number} delay={index * 0.08}><article className="participation-item"><span className="participation-number">{item.number}</span><span className="participation-icon"><Icon size={21} /></span><div><h3>{item.title}</h3><p>{item.body}</p></div><ExternalLink size={15} className="participation-arrow" /></article></Reveal>; })}</div>
        </div>
      </section>

      <section className="section-block highlights-section">
        <div className="site-container">
          <Reveal><div className="highlights-heading"><SectionHeading eyebrow="EVENT HIGHLIGHTS" title={<>A focused sprint<br /><em>for meaningful ideas.</em></>} /><p>Grounded in the poster’s challenge: start with a healthcare problem, then shape a solution.</p></div></Reveal>
          <div className="highlight-grid">
            <Reveal><div className="highlight-card highlight-card-large"><div className="highlight-card-top"><span className="highlight-icon"><HeartPulse size={19} /></span><span className="meta-kicker">FORMAT</span></div><strong>24<span>h</span></strong><p>A 24-hour hackathon at VIT Chennai.</p><div className="highlight-wave" aria-hidden="true"><svg viewBox="0 0 500 52" preserveAspectRatio="none"><path d="M0 28h102l18-12 16 30 20-27 16 8h78l16-16 16 29 19-38 18 26h181" /></svg></div></div></Reveal>
            <Reveal delay={0.08}><div className="highlight-card highlight-domain"><span className="meta-kicker">INNOVATION SPACE</span><strong>05</strong><p>Broad healthcare technology domains.</p><div className="highlight-dots"><i /><i /><i /><i /><i /></div></div></Reveal>
            <Reveal delay={0.16}><div className="highlight-card highlight-prize"><span className="meta-kicker">PRIZE POOL</span><strong>₹10,000</strong><p>For the Health Tech-A-Thon 2026.</p><Trophy className="highlight-trophy" size={22} /></div></Reveal>
          </div>
        </div>
      </section>

      <section className="section-block timeline-section" id="timeline">
        <div className="site-container timeline-layout">
          <Reveal><div><SectionHeading eyebrow="EVENT TIMELINE" title={<>Two days.<br /><em>Twenty-four hours.</em></>} description="The published event window is 14–15 December 2026. Further schedule details will be shared when available." /><div className="timeline-venue"><span className="venue-pin"><ArrowUpRight size={17} /></span><div><span className="meta-kicker">VENUE</span><strong>{eventDetails.venue}</strong><small>{siteConfig.institution}</small></div></div></div></Reveal>
          <Reveal delay={0.1}><EventTimeline /></Reveal>
        </div>
      </section>

      <section className="section-block coordinators-section">
        <div className="site-container">
          <Reveal><div className="coordinators-heading"><SectionHeading eyebrow="PEOPLE BEHIND THE EVENT" title={<>Connect with the<br /><em>coordinators.</em></>} description="Reach out to the student coordinators listed on the event poster. Faculty coordinator contact details are not listed here." /><span className="coordinator-note">VIT CHENNAI <i /> SENSE</span></div></Reveal>
          <div className="coordinator-grid">
            <Reveal><div className="coordinator-card student-coordinators"><div className="coordinator-card-head"><span className="coordinator-icon"><UsersRound size={19} /></span><div><span className="meta-kicker">STUDENT COORDINATORS</span><h3>Student team</h3></div></div><a href="tel:+916374069411"><span>01</span><strong>Isai Sundaramoorthy</strong><small>+91 63740 69411</small><ArrowUpRight size={15} /></a><a href="tel:+919840884753"><span>02</span><strong>S R Nandha Kishore</strong><small>+91 98408 84753</small><ArrowUpRight size={15} /></a></div></Reveal>
            <Reveal delay={0.1}><div className="coordinator-card faculty-coordinators"><div className="coordinator-card-head"><span className="coordinator-icon faculty"><HeartPulse size={19} /></span><div><span className="meta-kicker">FACULTY COORDINATORS</span><h3>School of Electronics Engineering</h3></div></div><div className="faculty-name"><strong>Dr. Annis Fathima A</strong><Badge tone="cyan">SENSE</Badge></div><div className="faculty-name"><strong>Dr. Muthulakshmi S</strong><Badge tone="cyan">SENSE</Badge></div><p className="faculty-contact-note">Contact details to be announced</p></div></Reveal>
          </div>
        </div>
      </section>

      <section className="final-cta-section"><div className="site-container final-cta"><div><span className="meta-kicker">HEALTH TECH-A-THON 2026</span><h2>Innovate <i>·</i> Collaborate <i>·</i> Transform</h2><p>{eventDetails.theme}</p></div><Button asChild size="lg"><Link href="/register">Enter the participant portal <ArrowUpRight size={17} /></Link></Button><span className="cta-corner-mark" aria-hidden="true">+</span></div></section>
    </PublicLayout>
  );
}
