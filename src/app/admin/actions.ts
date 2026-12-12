"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { problemStatements } from "@/lib/mock-data";
import { canPublishCategory, type ProblemCategory } from "@/lib/problem-schedule";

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

export async function saveMarks(userId: string, round1: number | null, round2: number | null): Promise<ActionResult> {
  if (!isValidMark(round1) || !isValidMark(round2)) {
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
    { user_id: userId, round1, round2, updated_at: new Date().toISOString() },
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

export async function publishProblemCategory(category: ProblemCategory): Promise<ActionResult> {
  if (category !== "hardware" && category !== "software") {
    return { ok: false, message: "Choose a valid problem statement category." };
  }

  const supabase = await getAdminClient();
  if (!supabase) return { ok: false, message: "Only signed-in admins can publish problem statements." };

  if (!canPublishCategory(category)) {
    return {
      ok: false,
      message: category === "hardware"
        ? "Hardware problem statements can be published from 13 December 2026, 12:00 AM IST."
        : "Software problem statements can be published from 14 December 2026, 12:00 AM IST.",
    };
  }

  const categoryProblems = problemStatements.filter((problem) => problem.category === category);
  if (!categoryProblems.length || categoryProblems.some((problem) => !problem.readyToPublish)) {
    return {
      ok: false,
      message: `Add and mark all ${categoryProblems.length || 5} ${category} problem statements ready in src/lib/mock-data.ts before publishing.`,
    };
  }

  const { error } = await supabase
    .from("problem_publications")
    .update({ published_at: new Date().toISOString() })
    .eq("category", category)
    .is("published_at", null);

  if (error) return { ok: false, message: error.message };

  revalidatePath("/admin");
  revalidatePath("/dashboard/problems");
  revalidatePath("/dashboard/problems/[id]", "page");
  return { ok: true, message: `All ${category} problem statements are now published.` };
}
