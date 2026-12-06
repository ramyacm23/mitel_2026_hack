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

  const { data } = await supabase
    .from("profiles")
    .select("id, full_name, email, submissions(project_title, problem_id, presentation_url), marks(round1, round2, published)")
    .eq("role", "student")
    .order("full_name");

  return <MarksTable rows={(data ?? []) as AdminRow[]} />;
}
