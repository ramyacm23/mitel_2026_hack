import { PageHeading } from "@/components/dashboard/page-heading";
import { SubmissionForm } from "@/components/forms/submission-form";

export default function SubmissionPage() {
  return <div className="dashboard-page"><PageHeading eyebrow="PPT SUBMISSION" title={<>Present your<br /><em>healthcare idea.</em></>} description="Submit your presentation link for your chosen problem statement." /><SubmissionForm /></div>;
}
