"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { PasswordInput } from "@/components/forms/password-input";
import { createClient } from "@/lib/supabase/client";
import { registrationSchema } from "@/lib/validation";

type RegistrationValues = {
  fullName: string;
  email: string;
  contact: string;
  college: string;
  password: string;
  confirmPassword: string;
};

export function RegisterForm() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = handleSubmit(async ({ fullName, email, contact, college, password }) => {
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, contact, college, registered: true },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      toast.error("Registration failed", { description: error.message });
      return;
    }
    toast.success("Registered", { description: "Check your email to confirm your account." });
    router.push("/login");
  });

  return (
    <form className="auth-form register-form" onSubmit={onSubmit} noValidate>
      <Field label="Full name" htmlFor="register-name" error={errors.fullName?.message}>
        <Input id="register-name" autoComplete="name" placeholder="Your full name" {...register("fullName")} />
      </Field>
      <Field label="Email address" htmlFor="register-email" error={errors.email?.message}>
        <Input id="register-email" type="email" autoComplete="email" placeholder="you@college.edu" {...register("email")} />
      </Field>
      <Field label="Contact number" htmlFor="register-contact" error={errors.contact?.message}>
        <Input id="register-contact" type="tel" autoComplete="tel" placeholder="+91 98765 43210" {...register("contact")} />
      </Field>
      <Field label="College" htmlFor="register-college" error={errors.college?.message}>
        <Input id="register-college" autoComplete="organization" placeholder="Your college name" {...register("college")} />
      </Field>
      <Field label="Password" htmlFor="register-password" error={errors.password?.message}>
        <PasswordInput id="register-password" autoComplete="new-password" invalid={!!errors.password} registration={register("password")} />
      </Field>
      <Field label="Confirm password" htmlFor="register-confirm" error={errors.confirmPassword?.message}>
        <PasswordInput id="register-confirm" autoComplete="new-password" invalid={!!errors.confirmPassword} registration={register("confirmPassword")} />
      </Field>
      <Button type="submit" size="lg" className="auth-submit" disabled={isSubmitting}>{isSubmitting ? <>Creating profile <LoaderCircle className="animate-spin" size={16} /></> : <>Create profile <ArrowRight size={16} /></>}</Button>
      <p className="auth-switch">Already registered? <Link href="/login">Sign in</Link></p>
    </form>
  );
}
