"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Check, CircleAlert, FileUp, LoaderCircle, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/field";
import { problemStatements } from "@/lib/mock-data";
import { createClient } from "@/lib/supabase/client";
import { submitPresentation } from "@/app/dashboard/submission/actions";

const formSchema = z.object({
  problemId: z.string().min(1, "Select a problem statement."),
  projectTitle: z.string().trim().min(3, "Enter a project title."),
  presentationUrl: z
    .string()
    .trim()
    .url("Enter a valid link.")
    .refine((url) => /^https:\/\/(drive|docs)\.google\.com\//.test(url), "Use a Google Drive or Google Slides link."),
  permission: z.boolean().refine((value) => value, "Confirm that the link is viewable."),
});

type FormValues = z.infer<typeof formSchema>;

export function SubmissionForm() {
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { problemId: "", projectTitle: "", presentationUrl: "", permission: false },
  });

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("submissions")
      .select("problem_id, project_title, presentation_url")
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          reset({
            problemId: data.problem_id ?? "",
            projectTitle: data.project_title ?? "",
            presentationUrl: data.presentation_url ?? "",
            permission: true,
          });
          setSaved(true);
        }
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = handleSubmit(async ({ problemId, projectTitle, presentationUrl }) => {
    const result = await submitPresentation({ problemId, projectTitle, presentationUrl });
    if (!result.ok) {
      toast.error("Could not save", { description: result.message });
      return;
    }
    setSaved(true);
    toast.success("Submission saved", { description: "Your presentation link is recorded." });
  });

  return (
    <div className="submission-layout">
      <div className="submission-form-column">
        <Card className="submission-team-card"><div className="submission-team-icon"><CircleAlert size={17} /></div><div><span className="meta-kicker">TEAM INFORMATION</span><h2>Team details are a placeholder</h2><p>Team registration is not connected in this phase. Team information can be linked here in Phase 2.</p></div><Badge tone="muted">Not connected</Badge></Card>
        <Card className="submission-form-card"><div className="submission-form-heading"><span className="submission-form-icon"><FileUp size={18} /></span><div><span className="meta-kicker">PRESENTATION DETAILS</span><h2>Submit your presentation</h2></div></div>
          {loading ? <p className="section-copy">Loading your submission…</p> : (
          <form className="submission-form" onSubmit={onSubmit} noValidate>
            <Field label="Selected problem statement" htmlFor="submission-problem" error={errors.problemId?.message}><select id="submission-problem" className="field-control field-select" aria-invalid={!!errors.problemId || undefined} {...register("problemId")}><option value="">Select a problem statement</option>{problemStatements.map((problem) => <option value={problem.id} key={problem.id}>{problem.id} · {problem.title}</option>)}</select></Field>
            <Field label="Project title" htmlFor="submission-title" error={errors.projectTitle?.message}><Input id="submission-title" placeholder="Enter your project title" aria-invalid={!!errors.projectTitle || undefined} {...register("projectTitle")} /></Field>
            <Field label="Presentation link" htmlFor="submission-url" hint="Paste a Google Drive or Google Slides link set to Anyone with the link can view." error={errors.presentationUrl?.message}><Input id="submission-url" type="url" placeholder="https://" aria-invalid={!!errors.presentationUrl || undefined} {...register("presentationUrl")} /></Field>
            <div className="link-permission-wrap"><label className="check-control link-permission"><input type="checkbox" {...register("permission")} /><span className="custom-check" /><span>I confirm that the presentation link is viewable by anyone with the link.</span></label>{errors.permission?.message ? <p className="field-error" role="alert">{errors.permission.message}</p> : null}</div>
            <div className="submission-deadline-note"><span className="meta-kicker">SUBMISSION DEADLINE</span><strong>To be announced</strong><small>The deadline will be shared by the organisers.</small></div>
            <Button type="submit" size="lg" className="submission-submit" disabled={isSubmitting}>{isSubmitting ? <>Saving <LoaderCircle size={16} className="animate-spin" /></> : <>{saved ? "Update submission" : "Submit presentation"} <Send size={15} /></>}</Button>
          </form>
          )}
        </Card>
      </div>
      <aside className="submission-status-column"><Card className="submission-current-status"><span className="meta-kicker">SUBMISSION STATUS</span><span className={saved ? "submission-state-badge demo-response" : "submission-state-badge"}>{saved ? <><Check size={13} /> Saved</> : <><CircleAlert size={13} /> Not submitted</>}</span><h2>{saved ? "Submission received" : "No presentation on record"}</h2><p>{saved ? "Your presentation link has been saved for the organisers. You can update it until the deadline." : "Fill in the form and submit to save your presentation link."}</p><div className="submission-status-divider" /><div className="submission-status-detail"><span>Data storage</span><strong>Connected</strong></div><div className="submission-status-detail"><span>Deadline</span><strong>To be announced</strong></div></Card>
        <Card className="submission-tips-card"><span className="meta-kicker">BEFORE YOU SUBMIT</span><h3>Check the link access</h3><p>Set the link to Anyone with the link can view, so the organisers and reviewers can open it.</p><div className="permission-icon-row"><span><Check size={14} /></span><small>Share permission confirmed by participant</small></div></Card></aside>
    </div>
  );
}
