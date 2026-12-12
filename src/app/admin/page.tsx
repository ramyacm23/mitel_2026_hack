import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MarksTable, type AdminRow } from "@/components/admin/marks-table";
import { ProblemPublishingPanel } from "@/components/admin/problem-publishing-panel";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (me?.role !== "admin") redirect("/dashboard");

  const { data: participants, error: participantsError } = await supabase
    .from("profiles")
    .select("id, full_name, email")
    .eq("role", "student")
    .order("full_name");

  const [publicationsResult, assignmentsResult, controlsResult] = await Promise.all([
    supabase.from("problem_publications").select("problem_id, domain_id, category, published_at"),
    supabase.from("problem_assignments").select("user_id, problem_id"),
    supabase.from("problem_category_controls").select("category, enabled"),
  ]);

  const participantIds = (participants ?? []).map((participant) => participant.id);
  let submissions: {
    user_id: string;
    project_title: string | null;
    problem_id: string | null;
    assigned_problem_id: string | null;
    presentation_url: string | null;
  }[] = [];
  let marks: { user_id: string; round1: number | null; round2: number | null; round3: number | null; published: boolean }[] = [];
  let submissionError: string | null = null;
  let marksError: string | null = null;

  if (participantIds.length) {
    const [submissionResult, marksResult] = await Promise.all([
      supabase
        .from("submissions")
        .select("user_id, project_title, problem_id, assigned_problem_id, presentation_url")
        .in("user_id", participantIds),
      supabase
        .from("marks")
        .select("user_id, round1, round2, round3, published")
        .in("user_id", participantIds),
    ]);
    submissions = submissionResult.data ?? [];
    marks = marksResult.data ?? [];
    submissionError = submissionResult.error?.message ?? null;
    marksError = marksResult.error?.message ?? null;
  }

  const submissionByUser = new Map(submissions.map((submission) => [submission.user_id, submission]));
  const marksByUser = new Map(marks.map((mark) => [mark.user_id, mark]));
  const assignmentByUser = new Map((assignmentsResult.data ?? []).map((assignment) => [assignment.user_id, assignment]));
  const rows: AdminRow[] = (participants ?? []).map((participant) => ({
    ...participant,
    submissions: submissionByUser.get(participant.id) ?? null,
    marks: marksByUser.get(participant.id) ?? null,
    assignment: assignmentByUser.get(participant.id) ?? null,
  }));
  const dataError = [participantsError?.message, submissionError, marksError].filter(Boolean).join(" ");
  const problemDataError = [publicationsResult.error?.message, assignmentsResult.error?.message, controlsResult.error?.message].filter(Boolean).join(" ");

  return (
    <>
      <ProblemPublishingPanel
        publications={publicationsResult.data ?? []}
        assignments={assignmentsResult.data ?? []}
        controls={controlsResult.data ?? []}
        dataError={problemDataError || null}
      />
      <MarksTable rows={rows} dataError={dataError || null} />
    </>
  );
}
