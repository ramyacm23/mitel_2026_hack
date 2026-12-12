"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { saveMarks, publishAllMarks } from "@/app/admin/actions";
import { LogoutButton } from "@/components/admin/logout-button";
import { ProblemOverride } from "@/components/admin/problem-override";
import { getProblem } from "@/lib/mock-data";

export type AdminRow = {
  id: string;
  full_name: string | null;
  email: string | null;
  submissions: { project_title: string | null; problem_id: string | null; assigned_problem_id: string | null; presentation_url: string | null } | null;
  assignment: { problem_id: string } | null;
  marks: { round1: number | null; round2: number | null; round3: number | null; published: boolean } | null;
};

type Draft = { round1: string; round2: string; round3: string };

function parseMark(value: string): number | null {
  return value.trim() === "" ? null : Number(value);
}

export function MarksTable({ rows, dataError }: { rows: AdminRow[]; dataError?: string | null }) {
  const [drafts, setDrafts] = useState<Record<string, Draft>>(() =>
    Object.fromEntries(
      rows.map((row) => [
        row.id,
        {
          round1: row.marks?.round1?.toString() ?? "",
          round2: row.marks?.round2?.toString() ?? "",
          round3: row.marks?.round3?.toString() ?? "",
        },
      ])
    )
  );
  const [pending, startTransition] = useTransition();

  function updateDraft(id: string, field: keyof Draft, value: string) {
    setDrafts((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  }

  function save(id: string) {
    const draft = drafts[id] ?? { round1: "", round2: "", round3: "" };
    startTransition(async () => {
      const result = await saveMarks(id, parseMark(draft.round1), parseMark(draft.round2), parseMark(draft.round3));
      if (result.ok) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  function publish() {
    startTransition(async () => {
      const result = await publishAllMarks();
      if (result.ok) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  return (
    <div className="admin-page">
      <div className="admin-toolbar">
        <div>
          <span className="meta-kicker">ADMIN</span>
          <h1>Enter and publish marks</h1>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button type="button" className="button" onClick={publish} disabled={pending}>
            Publish all marks
          </button>
          <LogoutButton />
        </div>
      </div>

      {dataError ? <p className="admin-data-error" role="alert">Some dashboard data could not be loaded: {dataError}</p> : null}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Problem</th>
              <th>Project</th>
              <th>Link</th>
              <th>Round 1</th>
              <th>Round 2</th>
              <th>Round 3</th>
              <th>Total</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const submission = row.submissions;
              const mark = row.marks;
              const draft = drafts[row.id] ?? { round1: "", round2: "", round3: "" };
              const total = (parseMark(draft.round1) ?? 0) + (parseMark(draft.round2) ?? 0) + (parseMark(draft.round3) ?? 0);
              const chosenProblemId = row.assignment?.problem_id ?? submission?.problem_id ?? null;
              const chosenProblem = chosenProblemId ? getProblem(chosenProblemId) : undefined;
              const hasMarks = draft.round1 !== "" || draft.round2 !== "" || draft.round3 !== "";

              return (
                <tr key={row.id}>
                  <td>{row.full_name ?? "-"}</td>
                  <td>{row.email ?? "-"}</td>
                  <td>
                    {submission ? (
                      <ProblemOverride
                        userId={row.id}
                        chosenId={chosenProblemId}
                        assignedId={submission.assigned_problem_id}
                      />
                    ) : chosenProblem ? (
                      <span className="admin-problem" title={chosenProblem.title}><strong>{chosenProblem.id}</strong><small>{chosenProblem.title}</small></span>
                    ) : "Not chosen"}
                  </td>
                  <td>{submission?.project_title ?? "No submission"}</td>
                  <td>
                    {submission?.presentation_url ? (
                      <a href={submission.presentation_url} target="_blank" rel="noreferrer">Open</a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    <input
                      className="field-control"
                      type="number"
                      min={0}
                      max={100}
                      value={draft.round1}
                      onChange={(e) => updateDraft(row.id, "round1", e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      className="field-control"
                      type="number"
                      min={0}
                      max={100}
                      value={draft.round2}
                      onChange={(e) => updateDraft(row.id, "round2", e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      className="field-control"
                      type="number"
                      min={0}
                      max={100}
                      value={draft.round3}
                      onChange={(e) => updateDraft(row.id, "round3", e.target.value)}
                    />
                  </td>
                  <td>{hasMarks ? total : "—"}</td>
                  <td>{mark?.published ? "Published" : "Not published"}</td>
                  <td>
                    <button type="button" className="button" onClick={() => save(row.id)} disabled={pending}>
                      Save
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
