import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020b18] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-cyan-300 text-[#03111e] shadow-[0_0_28px_rgba(0,229,255,.18)] hover:bg-cyan-200 hover:shadow-[0_0_34px_rgba(0,229,255,.3)]",
        secondary: "border border-white/15 bg-white/[0.04] text-slate-100 hover:border-cyan-300/40 hover:bg-cyan-300/[0.08]",
        ghost: "text-slate-300 hover:bg-white/[0.06] hover:text-white",
        outline: "border border-cyan-300/45 bg-cyan-300/[0.04] text-cyan-100 hover:bg-cyan-300/[0.11]",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-7 text-base",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
