import type { Metadata } from "next";
import { AuthShell } from "@/components/forms/auth-shell";
import { RegisterForm } from "@/components/forms/register-form";

export const metadata: Metadata = { title: "Participant registration" };

export default function RegisterPage() {
  return <AuthShell mode="register"><RegisterForm /></AuthShell>;
}
