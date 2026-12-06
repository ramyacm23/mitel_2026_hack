"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { PasswordInput } from "@/components/forms/password-input";
import { createClient } from "@/lib/supabase/client";
import { loginSchema, type LoginFormValues } from "@/lib/validation";

export function LoginForm() {
  const router = useRouter();
  const { register, handleSubmit, setValue, control, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
  });
  const remember = useWatch({ control, name: "remember" });

  const onSubmit = handleSubmit(async ({ email, password }) => {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast.error("Sign-in failed", { description: error.message });
      return;
    }
    toast.success("Signed in", { description: "Welcome to the participant portal." });
    const { data: { user } } = await supabase.auth.getUser();
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user!.id).single();
    router.push(profile?.role === "admin" ? "/admin" : "/dashboard");;
    router.refresh();
  });

  async function signInWithGoogle() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  return (
    <form className="auth-form" onSubmit={onSubmit} noValidate>
      <Field label="Email address" htmlFor="login-email" error={errors.email?.message}>
        <Input id="login-email" type="email" autoComplete="email" placeholder="you@college.edu" aria-invalid={!!errors.email || undefined} {...register("email")} />
      </Field>
      <Field label="Password" htmlFor="login-password" error={errors.password?.message}>
        <PasswordInput id="login-password" autoComplete="current-password" invalid={!!errors.password} registration={register("password")} />
      </Field>
      <div className="login-options">
        <label className="check-control"><input type="checkbox" checked={remember} onChange={(event) => setValue("remember", event.target.checked)} /><span className="custom-check" />Remember me</label>
        <button type="button" className="text-link" onClick={() => toast.message("Password recovery", { description: "Password recovery will be available soon." })}>Forgot password?</button>
      </div>
      <Button type="submit" size="lg" className="auth-submit" disabled={isSubmitting}>{isSubmitting ? <>Signing in <LoaderCircle className="animate-spin" size={16} /></> : <>Continue to portal <ArrowRight size={16} /></>}</Button>
      <Button type="button" size="lg" variant="outline" className="auth-submit" onClick={signInWithGoogle}>Continue with Google</Button>
      <p className="auth-switch">New to the event? <Link href="/register">Create a participant profile</Link></p>
    </form>
  );
}
