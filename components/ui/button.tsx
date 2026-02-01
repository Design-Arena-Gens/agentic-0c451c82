import type { ButtonHTMLAttributes, DetailedHTMLProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      intent: {
        solid: "bg-brand-500 text-white hover:bg-brand-400",
        subtle: "bg-slate-800 text-slate-100 hover:bg-slate-700",
        ghost: "bg-transparent hover:bg-slate-900"
      },
      size: {
        sm: "h-8 px-3",
        md: "h-10 px-4",
        lg: "h-12 px-6"
      }
    },
    defaultVariants: {
      intent: "solid",
      size: "md"
    }
  }
);

type ButtonProps = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> &
  VariantProps<typeof buttonVariants>;

export const Button = ({
  className,
  intent,
  size,
  ...props
}: ButtonProps) => (
  <button className={cn(buttonVariants({ intent, size }), className)} {...props} />
);
