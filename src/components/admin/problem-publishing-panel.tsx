"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Check, LockKeyhole, RadioTower } from "lucide-react";
import { setProblemCategoryControls, setProblemCategoryPublished } from "@/app/admin/actions";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { domains, problemStatements } from "@/lib/mock-data";
import type { ProblemCategory } from "@/types";

type Publication = {
  problem_id: string;
  domain_id: string;
  category: ProblemCategory;
  published_at: string | null;
};

type Assignment = { problem_id: string };
type CategoryControl = { category: ProblemCategory; enabled: boolean };

export function ProblemPublishingPanel({
  publications,
  assignments,
  controls,
  dataError,
}: {
  publications: Publication[];
  assignments: Assignment[];
  controls: CategoryControl[];
  dataError?: string | null;
}) {
  const [pending, startTransition] = useTransition();
  const publicationById = new Map(publications.map((publication) => [publication.problem_id, publication]));
  const controlsByCategory = new Map(controls.map((control) => [control.category, control.enabled]));
  const selectedCounts = new Map<string, number>();
  for (const assignment of assignments) {
    selectedCounts.set(assignment.problem_id, (selectedCounts.get(assignment.problem_id) ?? 0) + 1);
  }
  const ready = {
    hardware: problemStatements.filter((problem) => problem.category === "hardware").every((problem) => problem.readyToPublish),
    software: problemStatements.filter((problem) => problem.category === "software").every((problem) => problem.readyToPublish),
  };

  function toggleControls(category: ProblemCategory) {
    const enabled = controlsByCategory.get(category) ?? false;
    startTransition(async () => {
      const result = await setProblemCategoryControls(category, !enabled);
      if (result.ok) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  function setPublished(category: ProblemCategory, published: boolean) {
    startTransition(async () => {
      const result = await setProblemCategoryPublished(category, published);
      if (result.ok) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  function categoryControl(category: ProblemCategory) {
    const categoryProblems = problemStatements.filter((problem) => problem.category === category);
    const publishedCount = categoryProblems.filter((problem) => Boolean(publicationById.get(problem.id)?.published_at)).length;
    const isPublished = categoryProblems.length > 0 && publishedCount === categoryProblems.length;
    const hasPublished = publishedCount > 0;
    const isPartiallyPublished = publishedCount > 0 && !isPublished;
    const isEnabled = controlsByCategory.get(category) ?? false;
    const isReady = ready[category];
    const label = category === "hardware" ? "Hardware" : "Software";

    return (
      <div className="admin-publish-control" key={category}>
        <div className="admin-publish-control-copy">
          <strong>{label} problem statements</strong>
          <span>{isPublished ? "Published to participants" : isPartiallyPublished ? `${publishedCount} of ${categoryProblems.length} statements published` : "Not published"}</span>
          {!isReady && !isPublished ? <small>{categoryProblems.length} draft slots need content in src/lib/mock-data.ts.</small> : null}
          <div className="admin-publish-toggle-row">
            <button
              type="button"
              className={isEnabled ? "admin-publish-toggle enabled" : "admin-publish-toggle"}
              role="switch"
              aria-checked={isEnabled}
              aria-label={`${isEnabled ? "Disable" : "Enable"} ${label.toLowerCase()} publish controls`}
              onClick={() => toggleControls(category)}
              disabled={pending || !!dataError}
            >
              <span />
            </button>
            <span>{isEnabled ? "Publish controls enabled" : "Publish controls locked"}</span>
          </div>
        </div>
        <div className="admin-publish-actions">
          <button
            type="button"
            className="button"
            onClick={() => setPublished(category, true)}
            disabled={pending || !!dataError || !isEnabled || !isReady || isPublished}
          >
            <RadioTower size={14} /> Publish {label.toLowerCase()}
          </button>
          <button
            type="button"
            className="button admin-publish-unpublish"
            onClick={() => setPublished(category, false)}
            disabled={pending || !!dataError || !isEnabled || !hasPublished}
          >
            <Check size={14} /> Unpublish {label.toLowerCase()}
          </button>
        </div>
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
        <Badge tone="cyan"><LockKeyhole size={13} /> Admin controlled</Badge>
      </div>

      {dataError ? <p className="admin-data-error" role="alert">Problem statement data could not be loaded: {dataError}</p> : null}

      <Card className="admin-publish-card">
        <div className="admin-publish-heading">
          <span className="meta-kicker">ADMIN ONLY</span>
          <h2>Publication controls</h2>
          <p>Enable a category toggle to unlock its publish or unpublish button. Hardware controls the five hardware briefs; software controls both software briefs in all five domains.</p>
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
