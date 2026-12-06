import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MarksTable, type AdminRow } from "@/components/admin/marks-table";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: me } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (me?.role !== "admin") redirect("/dashboard");

  const [
    { data: participants, error: participantsError },
    { data: submissions, error: submissionsError },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, full_name, email, marks(round1, round2, published)")
      .eq("role", "student")
      .order("full_name"),
    supabase
      .from("submissions")
      .select("user_id, project_title, problem_id, presentation_url"),
  ]);

  const submissionsByUserId = new Map(
    (submissions ?? []).map(({ user_id, ...submission }) => [user_id, submission] as const)
  );
  const rows = (participants ?? []).map((participant) => {
    const submission = submissionsByUserId.get(participant.id);
    return {
      ...participant,
      submissions: submission ? [submission] : [],
    };
  });
  const loadError = participantsError ?? submissionsError;

  return <MarksTable rows={rows as AdminRow[]} loadError={loadError?.message ?? null} />;
}
