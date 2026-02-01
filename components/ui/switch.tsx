import { useId, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SwitchProps = {
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
  label?: string;
} & Omit<HTMLAttributes<HTMLButtonElement>, "onChange">;

export const Switch = ({
  checked,
  onCheckedChange,
  label,
  className,
  ...props
}: SwitchProps) => {
  const id = useId();

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          "flex h-6 w-11 rounded-full bg-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
          checked && "bg-brand-500",
          className
        )}
        {...props}
      >
        <span
          className={cn(
            "ml-1 inline-block h-4 w-4 rounded-full bg-white transition-transform",
            checked && "translate-x-5"
          )}
        />
      </button>
      {label ? (
        <label htmlFor={id} className="text-sm text-slate-200">
          {label}
        </label>
      ) : null}
    </div>
  );
};
