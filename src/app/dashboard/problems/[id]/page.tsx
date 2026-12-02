import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu, FileWarning } from "lucide-react";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getDomain, getProblem, problemStatements } from "@/lib/mock-data";

export function generateStaticParams() {
  return problemStatements.map((problem) => ({ id: problem.id }));
}

export default async function ProblemDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const problem = getProblem(id);
  if (!problem) notFound();
  const domain = getDomain(problem.domainId);

  return <div className="dashboard-page problem-detail-page"><Link href="/dashboard/problems" className="back-to-list"><ArrowLeft size={14} /> All problem statements</Link><PageHeading eyebrow={`ILLUSTRATIVE PROMPT · ${problem.id}`} title={problem.title} description={problem.summary} action={<Badge tone="gold" className="large-status-badge">Not an official challenge</Badge>} /><div className="illustrative-banner"><span><FileWarning size={16} /></span><p><strong>Sample content only.</strong> This fictional prompt demonstrates the detailed-view interface. It has not been released as an official challenge.</p></div><div className="problem-detail-layout"><div className="problem-detail-main"><Card className="problem-detail-copy"><div className="problem-detail-section"><span className="meta-kicker">PROBLEM BACKGROUND</span><p>{problem.background}</p></div><div className="problem-detail-section"><span className="meta-kicker">FULL DESCRIPTION</span><p>{problem.description}</p></div><div className="problem-detail-lists"><div className="problem-detail-section"><span className="meta-kicker"><CheckCircle2 size={14} /> EXPECTED OUTCOMES</span><ul>{problem.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></div><div className="problem-detail-section"><span className="meta-kicker"><FileWarning size={14} /> CONSTRAINTS</span><ul>{problem.constraints.map((constraint) => <li key={constraint}>{constraint}</li>)}</ul></div></div></Card></div><aside className="problem-detail-aside"><Card className="problem-aside-card"><span className="meta-kicker">CHALLENGE CATEGORY</span><h2>{domain?.title}</h2><span className="meta-kicker problem-tech-heading"><Cpu size={14} /> RELEVANT TECHNOLOGIES</span><div className="tech-tag-list">{problem.technologies.map((technology) => <Badge tone="muted" key={technology}>{technology}</Badge>)}</div><div className="problem-aside-note">Technologies are illustrative possibilities, not event requirements.</div></Card><Button asChild className="problem-cta-button"><Link href="/dashboard/submission">Prepare a presentation <ArrowUpRight size={15} /></Link></Button></aside></div></div>;
}
