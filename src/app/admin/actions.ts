"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type ActionResult = { ok: boolean; message: string };

function isValidMark(value: number | null) {
  return value === null || (Number.isFinite(value) && value >= 0 && value <= 100);
}

export async function saveMarks(userId: string, round1: number | null, round2: number | null): Promise<ActionResult> {
  if (!isValidMark(round1) || !isValidMark(round2)) {
    return { ok: false, message: "Marks must be between 0 and 100." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("marks").upsert(
    { user_id: userId, round1, round2, updated_at: new Date().toISOString() },
    { onConflict: "user_id" }
  );

  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin");
  return { ok: true, message: "Marks saved." };
}

export async function publishAllMarks(): Promise<ActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("marks").update({ published: true }).neq("published", true);

  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin");
  return { ok: true, message: "All marks published." };
}