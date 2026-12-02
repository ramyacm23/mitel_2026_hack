import Link from "next/link";
import { Activity, ArrowUpRight } from "lucide-react";
import { EventMark } from "@/components/layout/public-header";
import { siteConfig } from "@/config/site";

export function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-identity">
            <EventMark />
            <p>{siteConfig.institution}<br />{siteConfig.organiser}</p>
          </div>
          <div className="footer-meta">
            <span className="footer-label">Organised with</span>
            <p>{siteConfig.partners.join(" · ")}</p>
          </div>
          <div className="footer-meta">
            <span className="footer-label">Sponsored by</span>
            <p>{siteConfig.sponsor}</p>
          </div>
          <div className="footer-contact">
            <span className="footer-label">Contact</span>
            <p>Contact details to be announced</p>
            <Link href="/login">Participant portal <ArrowUpRight size={13} /></Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Health Tech-A-Thon · VIT Chennai</span>
          <span className="footer-pulse"><Activity size={14} /> Connecting devices. Empowering healthcare.</span>
        </div>
      </div>
    </footer>
  );
}
