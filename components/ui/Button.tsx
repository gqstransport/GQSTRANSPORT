import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white hover:bg-secondary",
  secondary: "bg-accent text-primary hover:opacity-90",
  ghost:
    "border border-white/40 bg-transparent text-white hover:border-accent hover:text-accent",
};

export function Button({ className, variant = "primary", type = "button", ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-sm px-5 py-2.5 text-sm font-semibold uppercase tracking-wide transition-colors",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
