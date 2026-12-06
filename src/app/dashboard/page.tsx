import Link from "next/link";
import { redirect } from "next/navigation";
import { Activity, ArrowRight, Bell, CalendarDays, Check, CircleAlert, Clock3, FileUp, MapPin, Trophy } from "lucide-react";
import { QuickLinkCard } from "@/components/dashboard/quick-link-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { eventDetails, getDaysUntilEvent, getEventStatus } from "@/lib/event";

const drivePattern = /^https:\/\/(drive|docs)\.google\.com\//;

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email, role")
    .eq("id", user.id)
    .single();

  // Admins go straight to the marks page
  if (profile?.role === "admin") redirect("/admin");

  const [{ data: submission }, { data: mark }] = await Promise.all([
    supabase
      .from("submissions")
      .select("project_title, presentation_url")
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("marks")
      .select("round1, round2")
      .eq("user_id", user.id)
      .eq("published", true)
      .maybeSingle(),
  ]);

  const days = getDaysUntilEvent();
  const status = getEventStatus();
  const linkIsDrive = submission ? drivePattern.test(submission.presentation_url) : false;
  const totalMark = mark ? (mark.round1 ?? 0) + (mark.round2 ?? 0) : null;

  return (
    <div className="dashboard-page">
      <div className="dashboard-welcome-row">
        <div className="welcome-copy">
          <span className="meta-kicker">WELCOME</span>
          <h1>{profile?.full_name ?? "Participant"}</h1>
          <p>{profile?.email ?? user.email}</p>
        </div>
        <div className="welcome-chip">
          <span className="welcome-chip-icon"><Activity size={18} /></span>
          <span><small>EVENT STATUS</small><strong><i /> {status}</strong></span>
        </div>
      </div>

      <div className="dashboard-stat-grid">
        <StatCard label="COUNTDOWN" value={`${days} days`} detail="Until 14 December 2026" icon={Clock3} />
        <StatCard label="EVENT DATES" value="14–15 Dec" detail={eventDetails.format} icon={CalendarDays} accent="violet" />
        <StatCard label="VENUE" value={eventDetails.venue} detail="VIT Chennai" icon={MapPin} accent="green" />
        <StatCard
          label="TOTAL MARKS"
          value={totalMark === null ? "Not released" : `${totalMark}`}
          detail={mark ? "Published by the organisers" : "Results will appear here"}
          icon={Trophy}
          accent="gold"
        />
      </div>

      <section className="dashboard-section-block">
        <div className="dashboard-section-heading">
          <div>
            <span className="meta-kicker">RESULTS</span>
            <h2>Round scores</h2>
          </div>
        </div>
        {mark ? (
          <div className="round-score-grid">
            <div className="round-score-card">
              <span>ROUND 1</span>
              <strong>{mark.round1 ?? "—"}</strong>
              <small>Score out of 100</small>
            </div>
            <div className="round-score-card">
              <span>ROUND 2</span>
              <strong>{mark.round2 ?? "—"}</strong>
              <small>Score out of 100</small>
            </div>
            <div className="round-score-card round-score-total">
              <span>TOTAL</span>
              <strong>{totalMark}</strong>
              <small>Combined score</small>
            </div>
          </div>
        ) : (
          <div className="round-score-pending">
            <Trophy size={18} />
            <p>Marks haven’t been released yet. Your round scores will appear here after the organisers publish them.</p>
          </div>
        )}
      </section>

      <section className="dashboard-section-block">
        <div className="dashboard-section-heading">
          <div>
            <span className="meta-kicker">PPT SUBMISSION</span>
            <h2>{submission ? "Submission saved" : "No submission yet"}</h2>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/dashboard/submission">
              {submission ? "Update submission" : "Submit presentation"} <ArrowRight size={14} />
            </Link>
          </Button>
        </div>
        {submission ? (
          <div className="submission-status-card">
            <div className="submission-status-icon">{linkIsDrive ? <Check size={18} /> : <CircleAlert size={18} />}</div>
            <div>
              <h3>{submission.project_title}</h3>
              <p>
                {linkIsDrive
                  ? "Google Drive link saved. Make sure it is set to Anyone with the link can view."
                  : "This is not a Google Drive link. Please update it."}
              </p>
              <p>
                <a href={submission.presentation_url} target="_blank" rel="noreferrer">Open saved link</a>
              </p>
            </div>
          </div>
        ) : (
          <p className="section-copy">Submit your presentation using a Google Drive or Google Slides link.</p>
        )}
      </section>

      <section className="dashboard-section-block">
        <div className="dashboard-section-heading">
          <div>
            <span className="meta-kicker">NEXT STEPS</span>
            <h2>Explore the event</h2>
          </div>
        </div>
        <div className="quick-link-grid">
          <QuickLinkCard href="/dashboard/about" title="About & Announcements" description="Event details and updates" icon={Bell} tone="violet" />
          <QuickLinkCard href="/dashboard/problems" title="Problem Statements" description="Browse the five challenge domains" icon={Activity} tone="cyan" />
          <QuickLinkCard href="/dashboard/submission" title="PPT Submission" description="Submit or update your link" icon={FileUp} tone="green" />
        </div>
      </section>
    </div>
  );
}
