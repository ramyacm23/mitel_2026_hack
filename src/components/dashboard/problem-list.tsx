"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { chooseProblemStatement } from "@/app/dashboard/problems/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DeleteProblemChoiceButton } from "@/components/dashboard/delete-problem-choice-button";
import { Input } from "@/components/ui/field";
import { domains } from "@/lib/mock-data";
import type { ProblemStatement } from "@/types";

export function ProblemList({
  problems,
  selectedProblemId,
  domainCounts,
  categoryCounts,
  dataError,
}: {
  problems: ProblemStatement[];
  selectedProblemId: string | null;
  domainCounts: Record<string, number>;
  categoryCounts: Record<string, number>;
  dataError?: string | null;
}) {
  const [query, setQuery] = useState("");
  const [activeDomain, setActiveDomain] = useState("all");
  const [pending, startTransition] = useTransition();

  const visible = useMemo(() => problems.filter((problem) => {
    const domain = domains.find((item) => item.id === problem.domainId);
    const matchesDomain = activeDomain === "all" || problem.domainId === activeDomain;
    const haystack = `${problem.id} ${problem.title} ${problem.summary} ${domain?.title ?? ""}`.toLowerCase();
    return matchesDomain && haystack.includes(query.trim().toLowerCase());
  }), [activeDomain, problems, query]);

  function choose(problemId: string) {
    startTransition(async () => {
      const result = await chooseProblemStatement(problemId);
      if (result.ok) toast.success(result.message);
      else toast.error("Could not save your choice", { description: result.message });
    });
  }

  return (
    <div>
      {dataError ? <p className="problem-data-error" role="alert">Problem statement availability could not be loaded. Please refresh or contact an organiser.</p> : null}
      <Card className="problem-filter-card">
        <label className="problem-search"><Search size={17} /><span className="sr-only">Search problem statements</span><Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title, ID or domain" /></label>
        <div className="problem-filter-heading"><SlidersHorizontal size={14} /><span>FILTER BY DOMAIN</span></div>
        <div className="domain-filter-list">
          <button className={activeDomain === "all" ? "domain-filter active" : "domain-filter"} type="button" onClick={() => setActiveDomain("all")}>All domains <span>{problems.length}</span></button>
          {domains.map((domain) => <button className={activeDomain === domain.id ? `domain-filter active domain-filter-${domain.accent}` : "domain-filter"} type="button" key={domain.id} onClick={() => setActiveDomain(domain.id)}>{domain.shortTitle}<span>{problems.filter((problem) => problem.domainId === domain.id).length}</span></button>)}
        </div>
      </Card>
      <div className="problem-results-heading"><span>{visible.length} {visible.length === 1 ? "published problem statement" : "published problem statements"}</span><span>3 hardware · 7 shared software slots per domain</span></div>
      {visible.length ? (
        <div className="problem-grid">
          {visible.map((problem) => {
            const domain = domains.find((item) => item.id === problem.domainId);
            const domainCount = domainCounts[problem.domainId] ?? 0;
            const categoryCount = categoryCounts[`${problem.domainId}:${problem.category}`] ?? 0;
            const isSelected = selectedProblemId === problem.id;
            const currentProblem = problems.find((item) => item.id === selectedProblemId);
            const currentDomain = currentProblem?.domainId;
            const alreadyInCategory = currentProblem?.domainId === problem.domainId && currentProblem.category === problem.category;
            const categoryCountWithoutSelf = categoryCount - (alreadyInCategory ? 1 : 0);
            const problemFull = categoryCountWithoutSelf >= problem.categorySlotLimit && !isSelected;
            const domainFull = domainCount >= 10 && currentDomain !== problem.domainId;
            const isFull = problemFull || domainFull;
            return (
              <Card className="problem-card" key={problem.id}>
                <div className="problem-card-top"><Badge tone={problem.category === "hardware" ? "violet" : "cyan"}>{problem.category}</Badge>{problem.draft ? <Badge tone="muted">Draft brief</Badge> : null}<Badge tone="muted">{categoryCount} / {problem.categorySlotLimit} {problem.category === "software" ? "shared slots" : "slots"}</Badge></div>
                <p className="problem-domain-label">{domain?.title}</p>
                <h2>{problem.title}</h2>
                <p className="problem-summary">{problem.summary}</p>
                <div className="problem-capacity-line">Domain capacity <strong>{domainCount} / 10</strong></div>
                <div className="problem-card-bottom">
                  <Button asChild variant="outline" size="sm"><Link href={`/dashboard/problems/${problem.id}`}>View details <ArrowUpRight size={14} /></Link></Button>
                  {isSelected ? <DeleteProblemChoiceButton disabled={pending} /> : (
                    <Button type="button" size="sm" variant="primary" disabled={pending || isFull} onClick={() => choose(problem.id)}>
                      {isFull ? "Full" : "Choose"}
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="empty-state">
          <span className="empty-state-icon"><Search size={19} /></span>
          <h2>{dataError ? "Problem statements unavailable" : problems.length ? "No matching problem statements" : "Problem statements will appear here"}</h2>
          <p>{dataError ? "The organisers may need to apply the Supabase slot migrations." : problems.length ? "Try another search or clear the domain filter." : "The organisers will publish the challenge briefs when they are ready."}</p>
          {problems.length ? <Button variant="secondary" size="sm" onClick={() => { setQuery(""); setActiveDomain("all"); }}>Clear filters</Button> : null}
        </Card>
      )}
    </div>
  );
}
