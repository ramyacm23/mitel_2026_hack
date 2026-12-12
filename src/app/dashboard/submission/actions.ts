"use server";
import { isSubmissionClosed } from "@/lib/deadline";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getProblem } from "@/lib/mock-data";

const submissionInput = z.object({
  problemId: z.string().min(1, "Select a problem statement."),
  projectTitle: z.string().trim().min(3, "Enter a project title."),
  presentationUrl: z
    .string()
    .trim()
    .url("Enter a valid link.")
    .refine((url) => /^https:\/\/(drive|docs)\.google\.com\//.test(url), "Use a Google Drive or Google Slides link."),
});

export type SubmissionState = { ok: boolean; message: string };

export async function submitPresentation(input: {
  problemId: string;
  projectTitle: string;
  presentationUrl: string;
}): Promise<SubmissionState> {
  const parsed = submissionInput.safeParse(input);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form and try again." };
  }

  if (isSubmissionClosed()) {
    return { ok: false, message: "Submissions are closed." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false, message: "Your session has ended. Please log in again." };
  }

  const problem = getProblem(parsed.data.problemId);
  if (!problem?.readyToPublish) {
    return { ok: false, message: "Choose a published problem statement before submitting." };
  }

  const { data: assignment } = await supabase
    .from("problem_assignments")
    .select("problem_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (assignment?.problem_id !== parsed.data.problemId) {
    return { ok: false, message: "Your submission must match your current problem statement choice." };
  }

  const { error } = await supabase.from("submissions").upsert(
    {
      user_id: user.id,
      problem_id: parsed.data.problemId,
      project_title: parsed.data.projectTitle,
      presentation_url: parsed.data.presentationUrl,
      submitted_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );

  if (error) {
    return { ok: false, message: error.message };
  }

  revalidatePath("/dashboard/submission");
  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return { ok: true, message: "Submission saved." };
}
