"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const publicLinks = [
  { label: "Domains", href: "/#domains" },
  { label: "About", href: "/#about" },
  { label: "Why Participate", href: "/#participate" },
  { label: "Timeline", href: "/#timeline" },
  { label: "Contact", href: "/#contact" },
];

export function EventMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="event-mark" aria-label="Health Tech-A-Thon 2026 home">
      <span className="event-mark-symbol" aria-hidden="true"><span /></span>
      <span className="event-mark-type">
        <strong>{compact ? "HTT 2026" : "HEALTH TECH-A-THON"}</strong>
        <small>{compact ? "VIT CHENNAI" : "2026 · VIT CHENNAI"}</small>
      </span>
    </Link>
  );
}

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="public-header">
      <div className="site-container public-header-inner">
        <EventMark />
        <nav className="public-nav" aria-label="Main navigation">
          {publicLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <div className="public-actions">
          <Button asChild variant="ghost" className="login-nav"><Link href="/login">Log in</Link></Button>
          <Button asChild size="sm"><Link href="/register">Register <ArrowUpRight size={14} /></Link></Button>
        </div>
        <button className="mobile-menu-trigger" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open ? (
        <div className="mobile-nav-panel">
          {publicLinks.map((item) => <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
          <Link href="/login" onClick={() => setOpen(false)}>Log in</Link>
          <Link href="/register" className="mobile-register" onClick={() => setOpen(false)}>Register <ArrowUpRight size={15} /></Link>
        </div>
      ) : null}
    </header>
  );
}
