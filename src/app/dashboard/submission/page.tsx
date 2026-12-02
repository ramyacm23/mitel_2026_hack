import { PageHeading } from "@/components/dashboard/page-heading";
import { SubmissionForm } from "@/components/forms/submission-form";
import { Badge } from "@/components/ui/badge";

export default function SubmissionPage() {
  return <div className="dashboard-page"><PageHeading eyebrow="PPT SUBMISSION" title={<>Present your<br /><em>healthcare idea.</em></>} description="Preview the presentation submission experience. The form is not connected to a database or event system." action={<Badge tone="gold" className="large-status-badge">Demo only</Badge>} /><div className="submission-disclaimer"><span>!</span><p>This Phase 1 form is for interface preview only. Do not enter sensitive or real participant information.</p></div><SubmissionForm /></div>;
}
