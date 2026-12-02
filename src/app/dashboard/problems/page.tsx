import { PageHeading } from "@/components/dashboard/page-heading";
import { ProblemList } from "@/components/dashboard/problem-list";
import { Badge } from "@/components/ui/badge";

export default function ProblemsPage() {
  return <div className="dashboard-page"><PageHeading eyebrow="PROBLEM STATEMENTS" title={<>Explore the challenge<br /><em>space.</em></>} description="Browse sample prompts across the five official innovation domains." action={<Badge tone="gold" className="large-status-badge">Illustrative only</Badge>} /><div className="illustrative-banner"><span>!</span><p><strong>Illustrative sample content.</strong> These example prompts are not officially released challenges and are included to demonstrate the interface only.</p></div><ProblemList /></div>;
}
