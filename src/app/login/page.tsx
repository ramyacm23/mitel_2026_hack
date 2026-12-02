import type { Metadata } from "next";
import { AuthShell } from "@/components/forms/auth-shell";
import { LoginForm } from "@/components/forms/login-form";

export const metadata: Metadata = { title: "Participant login" };

export default function LoginPage() {
  return <AuthShell mode="login"><LoginForm /></AuthShell>;
}
