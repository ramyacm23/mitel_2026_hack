import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu, FileWarning } from "lucide-react";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { getDomain, getProblem } from "@/lib/mock-data";

export default async function ProblemDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const problem = getProblem(id);
  if (!problem?.readyToPublish) notFound();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: publication } = await supabase
    .from("problem_publications")
    .select("problem_id")
    .eq("problem_id", id)
    .not("published_at", "is", null)
    .maybeSingle();
  if (!publication) notFound();

  const domain = getDomain(problem.domainId);

  return <div className="dashboard-page problem-detail-page"><Link href="/dashboard/problems" className="back-to-list"><ArrowLeft size={14} /> Back to problem choices</Link><PageHeading eyebrow={`PROBLEM STATEMENT · ${problem.id}`} title={problem.title} description={problem.summary} action={<Badge tone="cyan" className="large-status-badge">Published draft brief</Badge>} /><div className="problem-detail-layout"><div className="problem-detail-main"><Card className="problem-detail-copy"><div className="problem-detail-section"><span className="meta-kicker">PROBLEM BACKGROUND</span><p>{problem.background}</p></div><div className="problem-detail-section"><span className="meta-kicker">FULL DESCRIPTION</span><p>{problem.description}</p></div><div className="problem-detail-lists"><div className="problem-detail-section"><span className="meta-kicker"><CheckCircle2 size={14} /> EXPECTED OUTCOMES</span><ul>{problem.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></div><div className="problem-detail-section"><span className="meta-kicker"><FileWarning size={14} /> CONSTRAINTS</span><ul>{problem.constraints.map((constraint) => <li key={constraint}>{constraint}</li>)}</ul></div></div></Card></div><aside className="problem-detail-aside"><Card className="problem-aside-card"><span className="meta-kicker">CHALLENGE CATEGORY</span><h2>{domain?.title}</h2><span className="meta-kicker problem-tech-heading"><Cpu size={14} /> RELEVANT TECHNOLOGIES</span><div className="tech-tag-list">{problem.technologies.map((technology) => <Badge tone="muted" key={technology}>{technology}</Badge>)}</div></Card><Button asChild className="problem-cta-button"><Link href="/dashboard/problems">Choose from available slots <ArrowUpRight size={15} /></Link></Button></aside></div></div>;
}
