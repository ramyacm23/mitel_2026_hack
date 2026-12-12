"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { CalendarClock, Check, LockKeyhole, RadioTower } from "lucide-react";
import { publishProblemCategory } from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { domains, problemStatements } from "@/lib/mock-data";
import { formatProblemRelease, problemReleaseAt, type ProblemCategory } from "@/lib/problem-schedule";

type Publication = {
  problem_id: string;
  domain_id: string;
  category: ProblemCategory;
  publish_after: string;
  published_at: string | null;
};

type Assignment = { problem_id: string };

export function ProblemPublishingPanel({
  publications,
  assignments,
  dataError,
  now,
}: {
  publications: Publication[];
  assignments: Assignment[];
  dataError?: string | null;
  now: string;
}) {
  const [pending, startTransition] = useTransition();
  const currentTime = new Date(now).getTime();
  const publicationById = new Map(publications.map((publication) => [publication.problem_id, publication]));
  const selectedCounts = new Map<string, number>();
  for (const assignment of assignments) {
    selectedCounts.set(assignment.problem_id, (selectedCounts.get(assignment.problem_id) ?? 0) + 1);
  }
  const ready = {
    hardware: problemStatements.filter((problem) => problem.category === "hardware").every((problem) => problem.readyToPublish),
    software: problemStatements.filter((problem) => problem.category === "software").every((problem) => problem.readyToPublish),
  };
  const published = {
    hardware: publications.some((publication) => publication.category === "hardware" && publication.published_at),
    software: publications.some((publication) => publication.category === "software" && publication.published_at),
  };

  function publish(category: ProblemCategory) {
    startTransition(async () => {
      const result = await publishProblemCategory(category);
      if (result.ok) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  function categoryControl(category: ProblemCategory) {
    const release = new Date(problemReleaseAt[category]).getTime();
    const isOpen = currentTime >= release;
    const isPublished = published[category];
    const isReady = ready[category];
    const label = category === "hardware" ? "Hardware" : "Software";
    const count = problemStatements.filter((problem) => problem.category === category).length;

    return (
      <div className="admin-publish-control" key={category}>
        <div>
          <strong>{label} problem statements</strong>
          <span>{isPublished ? "Published to participants" : `Release opens ${formatProblemRelease(category)}`}</span>
          {!isReady && !isPublished ? <small>{count} draft slots need content in src/lib/mock-data.ts.</small> : null}
        </div>
        <button
          type="button"
          className="button"
          onClick={() => publish(category)}
          disabled={pending || isPublished || !isOpen || !isReady || !!dataError}
        >
          {isPublished ? <><Check size={14} /> Published</> : isReady && isOpen ? <><RadioTower size={14} /> Publish all {label.toLowerCase()}</> : <><LockKeyhole size={14} /> {isOpen ? "Drafts not ready" : "Scheduled"}</>}
        </button>
      </div>
    );
  }

  return (
    <section className="admin-page admin-problem-page">
      <div className="admin-toolbar">
        <div>
          <span className="meta-kicker">PROBLEM STATEMENTS</span>
          <h1>Publish and manage slots</h1>
          <p className="admin-page-description">Five domains · 10 participants per domain · 50 total places</p>
        </div>
        <Badge tone="cyan"><CalendarClock size={13} /> Release schedule · IST</Badge>
      </div>

      {dataError ? <p className="admin-data-error" role="alert">Problem statement data could not be loaded: {dataError}</p> : null}

      <Card className="admin-publish-card">
        <div className="admin-publish-heading">
          <span className="meta-kicker">ADMIN ONLY</span>
          <h2>Publication controls</h2>
          <p>Hardware publication opens 13 December; both software statements per domain open 14 December. The 15 hardcoded briefs are drafts in src/lib/mock-data.ts. Review and edit them before publishing; publication is a manual admin action.</p>
        </div>
        <div className="admin-publish-controls">{categoryControl("hardware")}{categoryControl("software")}</div>
      </Card>

      <div className="admin-domain-capacity-grid">
        {domains.map((domain) => {
          const domainProblems = problemStatements.filter((problem) => problem.domainId === domain.id);
          const domainCount = domainProblems.reduce((total, problem) => total + (selectedCounts.get(problem.id) ?? 0), 0);
          const hardwareCount = domainProblems.filter((problem) => problem.category === "hardware").reduce((total, problem) => total + (selectedCounts.get(problem.id) ?? 0), 0);
          const softwareCount = domainProblems.filter((problem) => problem.category === "software").reduce((total, problem) => total + (selectedCounts.get(problem.id) ?? 0), 0);
          return (
            <Card className="admin-domain-capacity" key={domain.id}>
              <div className="admin-domain-capacity-heading">
                <div><span className="meta-kicker">{domain.shortTitle}</span><h2>{domain.title}</h2></div>
                <strong>{domainCount}<small> / 10</small></strong>
              </div>
              <div className="admin-domain-category-summary"><span>Hardware <strong>{hardwareCount} / 3</strong></span><span>Software shared <strong>{softwareCount} / 7</strong></span></div>
              <div className="admin-slot-list">
                {domainProblems.map((problem) => {
                  const publication = publicationById.get(problem.id);
                  const count = selectedCounts.get(problem.id) ?? 0;
                  const isPublished = Boolean(publication?.published_at);
                  return (
                    <div className="admin-slot-row" key={problem.id}>
                      <div>
                        <span>{problem.category === "hardware" ? "Hardware" : problem.id.endsWith("software-1") ? "Software 1" : "Software 2"}</span>
                        <small>{problem.title}</small>
                      </div>
                      <span className="admin-slot-status">{problem.draft ? <Badge tone="violet">Draft text</Badge> : null}<Badge tone={isPublished ? "green" : "muted"}>{isPublished ? "Published" : "Unpublished"}</Badge><strong>{problem.category === "hardware" ? `${count} / 3` : `${count} selected`}</strong></span>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
      <p className="admin-capacity-note">Each domain has 3 hardware slots and 7 software slots shared by its two software statements, for a maximum of 10 participants. At most 50 participants can choose across all five domains.</p>
    </section>
  );
}
