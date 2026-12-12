"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { assignProblem } from "@/app/admin/actions";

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
  const [value, setValue] = useState(assignedId ?? chosenId ?? "");

  if (!chosenId) return <span>No submission</span>;

  function save() {
    const cleaned = value.trim();
    startTransition(async () => {
      const result = await assignProblem(userId, cleaned === "" ? null : cleaned);
      if (result.ok) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  function reset() {
    setValue(chosenId ?? "");
    startTransition(async () => {
      const result = await assignProblem(userId, null);
      if (result.ok) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <input
        className="field-control"
        value={value}
        placeholder="Type problem statement"
        onChange={(e) => setValue(e.target.value)}
        disabled={pending}
      />
      <div style={{ display: "flex", gap: 6 }}>
        <button type="button" className="button" onClick={save} disabled={pending}>
          Save
        </button>
        {assignedId ? (
          <button type="button" className="button" onClick={reset} disabled={pending}>
            Reset
          </button>
        ) : null}
      </div>
    </div>
  );
}
