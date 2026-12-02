"use client";

import { useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/field";

type PasswordInputProps = {
  id: string;
  autoComplete: string;
  invalid?: boolean;
  registration: UseFormRegisterReturn;
};

export function PasswordInput({ id, autoComplete, invalid, registration }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="password-control-wrap">
      <Input id={id} type={visible ? "text" : "password"} autoComplete={autoComplete} aria-invalid={invalid || undefined} {...registration} />
      <button type="button" className="password-toggle" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>
        {visible ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}
