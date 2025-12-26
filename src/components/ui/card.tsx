import { cn } from "@/lib/utils";
import type { HTMLAttributes, PropsWithChildren } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white shadow-sm",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...rest
}: CardProps & PropsWithChildren) {
  return (
    <div className={cn("border-b border-slate-100 p-6", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className,
  ...rest
}: CardProps & PropsWithChildren) {
  return (
    <h2
      className={cn("text-lg font-semibold text-slate-900", className)}
      {...rest}
    >
      {children}
    </h2>
  );
}

export function CardDescription({
  children,
  className,
  ...rest
}: CardProps & PropsWithChildren) {
  return (
    <p className={cn("text-sm text-slate-500", className)} {...rest}>
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
  ...rest
}: CardProps & PropsWithChildren) {
  return (
    <div className={cn("p-6 text-sm text-slate-700", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...rest
}: CardProps & PropsWithChildren) {
  return (
    <div className={cn("border-t border-slate-100 p-6", className)} {...rest}>
      {children}
    </div>
  );
}


