"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { problemStatements } from "@/lib/mock-data";

export type ChooseProblemResult = { ok: boolean; message: string };

export async function chooseProblemStatement(problemId: string): Promise<ChooseProblemResult> {
  if (!problemStatements.some((problem) => problem.id === problemId && problem.readyToPublish)) {
    return { ok: false, message: "That problem statement is not available." };
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Your session has ended. Please log in again." };

  const { error } = await supabase.rpc("choose_problem_statement", { p_problem_id: problemId });
  if (error) return { ok: false, message: error.message };

  revalidatePath("/dashboard/problems");
  revalidatePath("/dashboard/submission");
  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return { ok: true, message: "Your problem statement choice has been saved." };
}

export async function clearProblemStatementChoice(): Promise<ChooseProblemResult> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "Your session has ended. Please log in again." };

  const { data: cleared, error } = await supabase.rpc("clear_problem_statement_choice");
  if (error) return { ok: false, message: error.message };
  if (!cleared) return { ok: false, message: "You do not have an active problem statement choice." };

  revalidatePath("/dashboard/problems");
  revalidatePath("/dashboard/submission");
  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return { ok: true, message: "Your choice was deleted and its slot is now available." };
}
