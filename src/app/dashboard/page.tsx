import Link from "next/link";
import { redirect } from "next/navigation";
import { Activity, ArrowRight, Bell, CalendarDays, Check, CircleAlert, Clock3, FileUp, MapPin, Trophy } from "lucide-react";
import { QuickLinkCard } from "@/components/dashboard/quick-link-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { DeleteProblemChoiceButton } from "@/components/dashboard/delete-problem-choice-button";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { eventDetails, getDaysUntilEvent, getEventStatus } from "@/lib/event";
import { getDomain, getProblem } from "@/lib/mock-data";

const drivePattern = /^https:\/\/(drive|docs)\.google\.com\//;

function firstRelation<T>(value: T | T[] | null | undefined): T | null {
  return (Array.isArray(value) ? value[0] : value) ?? null;
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: profile }, { data: assignment }] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, email, role, submissions(project_title, presentation_url), marks(round1, round2, round3, published)")
      .eq("id", user.id)
      .eq("marks.published", true)
      .single(),
    supabase.from("problem_assignments").select("problem_id").eq("user_id", user.id).maybeSingle(),
  ]);

  // Admins go straight to the marks page
  if (profile?.role === "admin") redirect("/admin");

  const submission = firstRelation(profile?.submissions);
  const mark = firstRelation(profile?.marks);
  const totalMarks = mark ? (mark.round1 ?? 0) + (mark.round2 ?? 0) + (mark.round3 ?? 0) : null;
  const selectedProblem = assignment?.problem_id ? getProblem(assignment.problem_id) : undefined;
  const selectedDomain = selectedProblem ? getDomain(selectedProblem.domainId) : undefined;

  const days = getDaysUntilEvent();
  const status = getEventStatus();
  const linkIsDrive = submission ? drivePattern.test(submission.presentation_url) : false;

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
          label="YOUR MARKS"
          value={mark ? `${totalMarks ?? 0}` : "Not released"}
          detail={mark ? `R1: ${mark.round1 ?? "-"} · R2: ${mark.round2 ?? "-"} · R3: ${mark.round3 ?? "-"}` : "Published by the organisers"}
          icon={Trophy}
          accent="gold"
        />
      </div>

      <section className="dashboard-section-block participant-choice-card">
        <div className="dashboard-section-heading">
          <div>
            <span className="meta-kicker">PROBLEM STATEMENT SLOT</span>
            <h2>{selectedProblem ? "Your challenge choice" : "Choose an available challenge"}</h2>
          </div>
          <div className="problem-choice-actions">
            <Button asChild variant="outline" size="sm"><Link href="/dashboard/problems">{selectedProblem ? "View or change choice" : "Browse problem statements"} <ArrowRight size={14} /></Link></Button>
            {selectedProblem ? <DeleteProblemChoiceButton /> : null}
          </div>
        </div>
        {selectedProblem ? (
          <div className="submission-status-card">
            <div className="submission-status-icon"><Check size={18} /></div>
            <div><h3>{selectedProblem.title}</h3><p>{selectedDomain?.title} · {selectedProblem.category} · {selectedProblem.category === "hardware" ? "3 hardware slots in this domain" : "7 software slots shared across both briefs in this domain"}</p></div>
          </div>
        ) : (
          <p className="section-copy">One published problem statement can be selected per participant. Each domain has 3 hardware slots and 7 software slots shared across its two software briefs.</p>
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
