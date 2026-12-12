import { redirect } from "next/navigation";
import { PageHeading } from "@/components/dashboard/page-heading";
import { ProblemList } from "@/components/dashboard/problem-list";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";
import { problemStatements } from "@/lib/mock-data";

export default async function ProblemsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [publicationResult, assignmentResult, capacityResult] = await Promise.all([
    supabase.from("problem_publications").select("problem_id").not("published_at", "is", null),
    supabase.from("problem_assignments").select("problem_id").eq("user_id", user.id).maybeSingle(),
    supabase.rpc("get_problem_capacities"),
  ]);

  const publishedIds = new Set((publicationResult.data ?? []).map((row) => row.problem_id));
  const visibleProblems = problemStatements.filter((problem) => problem.readyToPublish && publishedIds.has(problem.id));
  const domainCounts: Record<string, number> = {};
  const categoryCounts: Record<string, number> = {};
  for (const row of capacityResult.data ?? []) {
    const count = Number(row.selected_count ?? 0);
    const domainId = row.domain_id;
    const category = problemStatements.find((problem) => problem.id === row.problem_id)?.category;
    if (domainId) {
      domainCounts[domainId] = (domainCounts[domainId] ?? 0) + count;
      if (category) {
        const key = `${domainId}:${category}`;
        categoryCounts[key] = (categoryCounts[key] ?? 0) + count;
      }
    }
  }
  const dataError = [publicationResult.error?.message, assignmentResult.error?.message, capacityResult.error?.message].filter(Boolean).join(" ");

  return (
    <div className="dashboard-page">
      <PageHeading
        eyebrow="PROBLEM STATEMENTS"
        title={<>Choose your challenge<br /><em>and claim a slot.</em></>}
        description="Choose one published problem statement. Each domain has 3 hardware slots and 7 software slots shared between its two software statements, for 10 participants total."
        action={<Badge tone="cyan" className="large-status-badge">One choice per participant</Badge>}
      />
      <ProblemList
        problems={visibleProblems}
        selectedProblemId={assignmentResult.data?.problem_id ?? null}
        domainCounts={domainCounts}
        categoryCounts={categoryCounts}
        dataError={dataError || null}
      />
    </div>
  );
}
