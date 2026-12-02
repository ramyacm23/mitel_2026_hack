"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Check, CircleAlert, FileUp, LoaderCircle, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/field";
import { problemStatements } from "@/lib/mock-data";
import { submissionSchema, type SubmissionFormValues } from "@/lib/validation";

export function SubmissionForm() {
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SubmissionFormValues>({
    resolver: zodResolver(submissionSchema),
    defaultValues: { problemId: "", projectTitle: "", presentationUrl: "", permission: false },
  });

  const onSubmit = handleSubmit(async () => {
    await new Promise((resolve) => window.setTimeout(resolve, 400));
    setDemoSubmitted(true);
    toast.info("Demo response shown", { description: "Nothing was sent, stored or submitted to an event system." });
  });

  return (
    <div className="submission-layout">
      <div className="submission-form-column">
        <Card className="submission-team-card"><div className="submission-team-icon"><CircleAlert size={17} /></div><div><span className="meta-kicker">TEAM INFORMATION</span><h2>Team details are a placeholder</h2><p>Team registration is not connected in this phase. Team information can be linked here in Phase 2.</p></div><Badge tone="muted">Not connected</Badge></Card>
        <Card className="submission-form-card"><div className="submission-form-heading"><span className="submission-form-icon"><FileUp size={18} /></span><div><span className="meta-kicker">PRESENTATION DETAILS</span><h2>Prepare your submission</h2></div></div>
          <form className="submission-form" onSubmit={onSubmit} noValidate>
            <Field label="Selected problem statement" htmlFor="submission-problem" error={errors.problemId?.message}><select id="submission-problem" className="field-control field-select" aria-invalid={!!errors.problemId || undefined} {...register("problemId")}><option value="">Select an illustrative prompt</option>{problemStatements.map((problem) => <option value={problem.id} key={problem.id}>{problem.id} · {problem.title}</option>)}</select></Field>
            <Field label="Project title" htmlFor="submission-title" error={errors.projectTitle?.message}><Input id="submission-title" placeholder="Enter your project title" aria-invalid={!!errors.projectTitle || undefined} {...register("projectTitle")} /></Field>
            <Field label="Presentation link" htmlFor="submission-url" hint="Paste a viewable link to your presentation." error={errors.presentationUrl?.message}><Input id="submission-url" type="url" placeholder="https://" aria-invalid={!!errors.presentationUrl || undefined} {...register("presentationUrl")} /></Field>
            <div className="link-permission-wrap"><label className="check-control link-permission"><input type="checkbox" {...register("permission")} /><span className="custom-check" /><span>I confirm that the presentation link can be viewed by the event reviewers.</span></label>{errors.permission?.message ? <p className="field-error" role="alert">{errors.permission.message}</p> : null}</div>
            <div className="submission-deadline-note"><span className="meta-kicker">SUBMISSION DEADLINE</span><strong>To be announced</strong><small>No deadline has been published in this preview.</small></div>
            <Button type="submit" size="lg" className="submission-submit" disabled={isSubmitting}>{isSubmitting ? <>Preparing demo response <LoaderCircle size={16} className="animate-spin" /></> : <>Submit presentation <Send size={15} /></>}</Button>
            <p className="submission-form-fineprint">Demo only. This form does not send or save the entered information.</p>
          </form>
        </Card>
      </div>
      <aside className="submission-status-column"><Card className="submission-current-status"><span className="meta-kicker">SUBMISSION STATUS</span><span className={demoSubmitted ? "submission-state-badge demo-response" : "submission-state-badge"}>{demoSubmitted ? <><Check size={13} /> Demo response shown</> : <><CircleAlert size={13} /> Not submitted</>}</span><h2>{demoSubmitted ? "Preview complete" : "No presentation on record"}</h2><p>{demoSubmitted ? "The validated form triggered a local demo message. No submission was received or stored." : "This portal preview does not have a connected submission service."}</p><div className="submission-status-divider" /><div className="submission-status-detail"><span>Current mode</span><strong>Frontend demo</strong></div><div className="submission-status-detail"><span>Data storage</span><strong>Not connected</strong></div><div className="submission-status-detail"><span>Deadline</span><strong>To be announced</strong></div></Card>
        <Card className="submission-tips-card"><span className="meta-kicker">BEFORE YOU CONTINUE</span><h3>Check the link access</h3><p>When a real submission flow is available, the presentation link will need to be viewable by the intended reviewers.</p><div className="permission-icon-row"><span><Check size={14} /></span><small>Share permission confirmed by participant</small></div></Card></aside>
    </div>
  );
}
