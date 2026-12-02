"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/field";
import { domains, problemStatements } from "@/lib/mock-data";

export function ProblemList() {
  const [query, setQuery] = useState("");
  const [activeDomain, setActiveDomain] = useState("all");
  const visible = useMemo(() => problemStatements.filter((problem) => {
    const domain = domains.find((item) => item.id === problem.domainId);
    const matchesDomain = activeDomain === "all" || problem.domainId === activeDomain;
    const haystack = `${problem.id} ${problem.title} ${problem.summary} ${domain?.title ?? ""}`.toLowerCase();
    return matchesDomain && haystack.includes(query.trim().toLowerCase());
  }), [activeDomain, query]);

  return (
    <div>
      <Card className="problem-filter-card"><label className="problem-search"><Search size={17} /><span className="sr-only">Search problem statements</span><Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title, ID or domain" /></label><div className="problem-filter-heading"><SlidersHorizontal size={14} /><span>FILTER BY DOMAIN</span></div><div className="domain-filter-list"><button className={activeDomain === "all" ? "domain-filter active" : "domain-filter"} type="button" onClick={() => setActiveDomain("all")}>All domains <span>{problemStatements.length}</span></button>{domains.map((domain) => <button className={activeDomain === domain.id ? `domain-filter active domain-filter-${domain.accent}` : "domain-filter"} type="button" key={domain.id} onClick={() => setActiveDomain(domain.id)}>{domain.shortTitle}<span>{problemStatements.filter((problem) => problem.domainId === domain.id).length}</span></button>)}</div></Card>
      <div className="problem-results-heading"><span>{visible.length} illustrative {visible.length === 1 ? "prompt" : "prompts"}</span><span>Not officially released challenges</span></div>
      {visible.length ? <div className="problem-grid">{visible.map((problem) => { const domain = domains.find((item) => item.id === problem.domainId); return <Card className="problem-card" key={problem.id}><div className="problem-card-top"><Badge tone="cyan">{problem.id}</Badge><Badge tone="gold">Illustrative sample</Badge></div><p className="problem-domain-label">{domain?.title}</p><h2>{problem.title}</h2><p className="problem-summary">{problem.summary}</p><div className="problem-card-bottom"><span>Sample content · not an official challenge</span><Button asChild variant="outline" size="sm"><Link href={`/dashboard/problems/${problem.id}`}>View details <ArrowUpRight size={14} /></Link></Button></div></Card>; })}</div> : <Card className="empty-state"><span className="empty-state-icon"><Search size={19} /></span><h2>No matching prompts</h2><p>Try another search or clear the domain filter.</p><Button variant="secondary" size="sm" onClick={() => { setQuery(""); setActiveDomain("all"); }}>Clear filters</Button></Card>}
    </div>
  );
}
