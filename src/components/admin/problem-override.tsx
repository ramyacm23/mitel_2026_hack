"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { assignProblem } from "@/app/admin/actions";
import { problemStatements } from "@/lib/mock-data";

export function ProblemOverride({
  userId,
  chosenId,
  assignedId,
}: {
  userId: string;
  chosenId: string | null;
  assignedId: string | null;
}) {
  const [pending, startTransition] = useTransition();
  const current = assignedId ?? chosenId ?? "";

  function change(problemId: string | null) {
    startTransition(async () => {
      const result = await assignProblem(userId, problemId);
      if (result.ok) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <select
        className="field-control field-select"
        value={current}
        disabled={pending || !chosenId}
        onChange={(e) => e.target.value && change(e.target.value)}
      >
        {!chosenId ? <option value="">No submission</option> : null}
        {problemStatements.map((p) => (
          <option key={p.id} value={p.id}>
            {p.id} · {p.title}
          </option>
        ))}
      </select>
      {assignedId ? (
        <button type="button" className="button" onClick={() => change(null)} disabled={pending}>
          Reset to participant's choice
        </button>
      ) : null}
    </div>
  );
}