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
import { saveDemoUser } from "@/lib/mock-auth";
import { registrationSchema, type RegistrationFormValues } from "@/lib/validation";

export function RegisterForm() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "", institution: "", phone: "" },
  });

  const onSubmit = handleSubmit(async ({ fullName, email }) => {
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    saveDemoUser({ fullName, email });
    toast.info("Demo profile ready", { description: "The portal preview is open. No participant account was created." });
    router.push("/dashboard");
  });

  return (
    <form className="auth-form register-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid-two">
        <Field label="Full name" htmlFor="register-name" error={errors.fullName?.message}><Input id="register-name" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.fullName || undefined} {...register("fullName")} /></Field>
        <Field label="Email address" htmlFor="register-email" error={errors.email?.message}><Input id="register-email" type="email" autoComplete="email" placeholder="you@college.edu" aria-invalid={!!errors.email || undefined} {...register("email")} /></Field>
        <Field label="College / institution" htmlFor="register-institution" error={errors.institution?.message}><Input id="register-institution" autoComplete="organization" placeholder="Institution name" aria-invalid={!!errors.institution || undefined} {...register("institution")} /></Field>
        <Field label="Phone number" htmlFor="register-phone" error={errors.phone?.message}><Input id="register-phone" type="tel" autoComplete="tel" placeholder="+91 00000 00000" aria-invalid={!!errors.phone || undefined} {...register("phone")} /></Field>
        <Field label="Password" htmlFor="register-password" hint="At least 8 characters." error={errors.password?.message}><PasswordInput id="register-password" autoComplete="new-password" invalid={!!errors.password} registration={register("password")} /></Field>
        <Field label="Confirm password" htmlFor="register-confirm" error={errors.confirmPassword?.message}><PasswordInput id="register-confirm" autoComplete="new-password" invalid={!!errors.confirmPassword} registration={register("confirmPassword")} /></Field>
      </div>
      <Button type="submit" size="lg" className="auth-submit" disabled={isSubmitting}>{isSubmitting ? <>Preparing demo profile <LoaderCircle className="animate-spin" size={16} /></> : <>Create demo profile <ArrowRight size={16} /></>}</Button>
      <p className="auth-switch">Already have a profile? <Link href="/login">Log in to the demo</Link></p>
    </form>
  );
}
