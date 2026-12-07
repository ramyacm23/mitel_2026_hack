import { PageHeading } from "@/components/dashboard/page-heading";
import { ProblemList } from "@/components/dashboard/problem-list";
import { Badge } from "@/components/ui/badge";

export default function ProblemsPage() {
  return <div className="dashboard-page"><PageHeading eyebrow="PROBLEM STATEMENTS" title={<>Explore the challenge<br /><em>space.</em></>} description="Review the official problem statements across the innovation domains." action={<Badge tone="cyan" className="large-status-badge">Official challenges</Badge>} /><ProblemList /></div>;
}
