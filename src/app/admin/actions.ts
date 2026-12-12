"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { problemStatements } from "@/lib/mock-data";
import type { ProblemCategory } from "@/types";

type ActionResult = { ok: boolean; message: string };

async function getAdminClient() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) return null;

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || profile?.role !== "admin") return null;
  return supabase;
}

function isValidMark(value: number | null) {
  return value === null || (Number.isFinite(value) && value >= 0 && value <= 100);
}

export async function saveMarks(userId: string, round1: number | null, round2: number | null, round3: number | null): Promise<ActionResult> {
  if (!isValidMark(round1) || !isValidMark(round2) || !isValidMark(round3)) {
    return { ok: false, message: "Marks must be between 0 and 100." };
  }

  const supabase = await getAdminClient();
  if (!supabase) return { ok: false, message: "Only signed-in admins can save marks." };

  const { data: participant, error: participantError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (participantError || participant?.role !== "student") {
    return { ok: false, message: "The selected participant could not be found." };
  }

  const { error } = await supabase.from("marks").upsert(
    { user_id: userId, round1, round2, round3, updated_at: new Date().toISOString() },
    { onConflict: "user_id" }
  );

  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin");
  return { ok: true, message: "Marks saved." };
}

export async function publishAllMarks(): Promise<ActionResult> {
  const supabase = await getAdminClient();
  if (!supabase) return { ok: false, message: "Only signed-in admins can publish marks." };

  const { error } = await supabase.from("marks").update({ published: true }).neq("published", true);

  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin");
  return { ok: true, message: "All marks published." };
}
export async function setProblemCategoryControls(category: ProblemCategory, enabled: boolean): Promise<ActionResult> {
  if ((category !== "hardware" && category !== "software") || typeof enabled !== "boolean") {
    return { ok: false, message: "Choose valid problem statement controls." };
  }
  const supabase = await getAdminClient();
  if (!supabase) return { ok: false, message: "Only signed-in admins can change problem statement controls." };

  const { data, error } = await supabase
    .from("problem_category_controls")
    .update({ enabled, updated_at: new Date().toISOString() })
    .eq("category", category)
    .select("category")
    .maybeSingle();
  if (error || !data) return { ok: false, message: error?.message ?? "Problem statement controls could not be updated." };

  revalidatePath("/admin");
  return { ok: true, message: `${category === "hardware" ? "Hardware" : "Software"} publish controls ${enabled ? "enabled" : "locked"}.` };
}

export async function setProblemCategoryPublished(category: ProblemCategory, published: boolean): Promise<ActionResult> {
  if ((category !== "hardware" && category !== "software") || typeof published !== "boolean") {
    return { ok: false, message: "Choose a valid problem statement category and status." };
  }

  const supabase = await getAdminClient();
  if (!supabase) return { ok: false, message: "Only signed-in admins can publish problem statements." };

  const { data: controls, error: controlsError } = await supabase
    .from("problem_category_controls")
    .select("enabled")
    .eq("category", category)
    .maybeSingle();
  if (controlsError || !controls?.enabled) {
    return { ok: false, message: "Enable this category's admin toggle before changing publication status." };
  }

  const categoryProblems = problemStatements.filter((problem) => problem.category === category);
  if (published && (!categoryProblems.length || categoryProblems.some((problem) => !problem.readyToPublish))) {
    return {
      ok: false,
      message: `Add and mark all ${categoryProblems.length || 5} ${category} problem statements ready in src/lib/mock-data.ts before publishing.`,
    };
  }

  const { error } = await supabase
    .from("problem_publications")
    .update({ published_at: published ? new Date().toISOString() : null })
    .eq("category", category);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin");
  revalidatePath("/dashboard/problems");
  revalidatePath("/dashboard/problems/[id]", "page");
  return { ok: true, message: `All ${category} problem statements are now ${published ? "published" : "unpublished"}.` };
}

export async function assignProblem(userId: string, problemId: string | null): Promise<ActionResult> {
  const supabase = await getAdminClient();
  if (!supabase) return { ok: false, message: "Only signed-in admins can reassign a problem." };

  const { data: participant, error: participantError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();
  if (participantError || participant?.role !== "student") {
    return { ok: false, message: "The selected participant could not be found." };
  }

  if (problemId !== null && !problemStatements.some((problem) => problem.id === problemId)) {
    return { ok: false, message: "Choose one of the hardcoded problem statements." };
  }

  const { data: submission, error: submissionError } = await supabase
    .from("submissions")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();
  if (submissionError || !submission) {
    return { ok: false, message: "This participant has no submission to reassign." };
  }

  const { error } = await supabase
    .from("submissions")
    .update({ assigned_problem_id: problemId })
    .eq("user_id", userId);

  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin");
  return { ok: true, message: problemId ? "Problem reassigned." : "Reverted to participant's choice." };
}
