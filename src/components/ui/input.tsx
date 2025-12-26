import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
}

export function Input({
  label,
  description,
  className,
  id,
  ...rest
}: InputProps) {
  const inputId = id ?? rest.name;

  return (
    <label className="flex flex-col gap-2 text-sm text-slate-600" htmlFor={inputId}>
      {label && <span className="font-medium text-slate-900">{label}</span>}
      <input
        id={inputId}
        className={cn(
          "rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30",
          className,
        )}
        {...rest}
      />
      {description && <span className="text-xs text-slate-500">{description}</span>}
    </label>
  );
}


