export const SUBMISSION_DEADLINE = new Date("2026-12-11T00:00:00+05:30");

export function isSubmissionClosed(now: Date = new Date()): boolean {
  return now.getTime() >= SUBMISSION_DEADLINE.getTime();
}