import { redirect } from "next/navigation";
import { PageHeading } from "@/components/dashboard/page-heading";
import { SubmissionForm } from "@/components/forms/submission-form";
import { createClient } from "@/lib/supabase/server";
import { getProblem } from "@/lib/mock-data";

export default async function SubmissionPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: assignment } = await supabase
    .from("problem_assignments")
    .select("problem_id")
    .eq("user_id", user.id)
    .maybeSingle();
  const candidate = assignment?.problem_id ? getProblem(assignment.problem_id) : undefined;
  const selectedProblem = candidate?.readyToPublish ? candidate : null;

  return <div className="dashboard-page"><PageHeading eyebrow="PPT SUBMISSION" title={<>Present your<br /><em>healthcare idea.</em></>} description={selectedProblem ? `Your presentation should respond to ${selectedProblem.title}.` : "Choose an available problem statement before submitting a presentation."} /><SubmissionForm selectedProblem={selectedProblem} /></div>;
}
