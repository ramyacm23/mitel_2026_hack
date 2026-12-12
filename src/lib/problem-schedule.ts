import type { ProblemStatement } from "@/types";

export type ProblemCategory = ProblemStatement["category"];

export const problemReleaseAt: Record<ProblemCategory, string> = {
  hardware: "2026-12-13T00:00:00+05:30",
  software: "2026-12-14T00:00:00+05:30",
};

export function canPublishCategory(category: ProblemCategory, now = new Date()) {
  return now.getTime() >= new Date(problemReleaseAt[category]).getTime();
}

export function formatProblemRelease(category: ProblemCategory) {
  return new Date(problemReleaseAt[category]).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }) + " IST";
}
