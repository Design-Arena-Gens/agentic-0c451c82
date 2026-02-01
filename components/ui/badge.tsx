import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
  {
    variants: {
      intent: {
        default: "border-brand-500/40 bg-brand-500/10 text-brand-200",
        neutral: "border-slate-700 bg-slate-800 text-slate-200",
        danger: "border-red-500/40 bg-red-500/10 text-red-200"
      }
    },
    defaultVariants: {
      intent: "default"
    }
  }
);

type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

export const Badge = ({ className, intent, ...props }: BadgeProps) => (
  <span className={cn(badgeVariants({ intent }), className)} {...props} />
);
