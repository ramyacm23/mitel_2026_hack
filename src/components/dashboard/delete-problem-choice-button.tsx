"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { clearProblemStatementChoice } from "@/app/dashboard/problems/actions";
import { Button } from "@/components/ui/button";

export function DeleteProblemChoiceButton({ disabled = false }: { disabled?: boolean }) {
  const [pending, startTransition] = useTransition();

  function clearChoice() {
    startTransition(async () => {
      const result = await clearProblemStatementChoice();
      if (result.ok) toast.success(result.message);
      else toast.error("Could not delete your choice", { description: result.message });
    });
  }

  return (
    <Button type="button" size="sm" variant="secondary" disabled={disabled || pending} onClick={clearChoice}>
      <Trash2 size={14} /> Delete choice
    </Button>
  );
}
