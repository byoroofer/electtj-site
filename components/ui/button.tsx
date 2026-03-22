import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold tracking-[0.01em] transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(242,205,142,0.9)] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgba(7,16,31,1)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-[rgba(242,205,142,0.42)] bg-[linear-gradient(135deg,#f5d59c_0%,#d8a551_100%)] text-slate-950 shadow-[0_18px_48px_rgba(216,165,81,0.28)] hover:-translate-y-0.5 hover:shadow-[0_24px_56px_rgba(216,165,81,0.34)]",
        secondary:
          "border border-white/14 bg-white/6 text-white shadow-[0_12px_28px_rgba(5,10,22,0.24)] hover:-translate-y-0.5 hover:border-white/24 hover:bg-white/10",
        ghost:
          "border border-transparent bg-transparent text-slate-200 hover:bg-white/6 hover:text-white",
        light:
          "border border-slate-200/90 bg-white text-slate-950 shadow-[0_18px_46px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50",
        outline:
          "border border-[rgba(148,163,184,0.22)] bg-[rgba(255,255,255,0.03)] text-slate-100 hover:border-[rgba(242,205,142,0.35)] hover:bg-[rgba(255,255,255,0.06)]",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-7 text-base",
        icon: "h-11 w-11 rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, size, variant, ...props }, ref) => {
    return <button className={cn(buttonVariants({ className, size, variant }))} ref={ref} {...props} />;
  },
);

Button.displayName = "Button";
