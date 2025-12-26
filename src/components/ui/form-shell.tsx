import type {
  FormEventHandler,
  PropsWithChildren,
  ReactNode,
} from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./card";

interface FormShellProps extends PropsWithChildren {
  title: string;
  description?: string;
  footer?: ReactNode;
  as?: "div" | "form";
  onSubmit?: FormEventHandler<HTMLFormElement>;
  action?: (formData: FormData) => void | Promise<void>;
}

export function FormShell({
  title,
  description,
  footer,
  children,
  as = "form",
  onSubmit,
  action,
}: FormShellProps) {
  const card = (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <p className="text-sm text-slate-500">{description}</p>}
      </CardHeader>
      <CardContent>
        <div className="space-y-4">{children}</div>
      </CardContent>
      {footer && <CardFooter className="flex justify-end">{footer}</CardFooter>}
    </Card>
  );

  if (as === "form") {
    return (
      <form className="space-y-6" onSubmit={onSubmit} action={action}>
        {card}
      </form>
    );
  }

  return card;
}

