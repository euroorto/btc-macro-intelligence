import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "primary" | "ghost" | "outline";
};

export function Button({ asChild, className, variant = "primary", ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-blue disabled:opacity-50",
        variant === "primary" && "bg-accent-blue text-white hover:bg-blue-500",
        variant === "ghost" && "text-muted hover:bg-white/5 hover:text-foreground",
        variant === "outline" && "border border-border bg-transparent text-foreground hover:bg-white/5",
        className,
      )}
      {...props}
    />
  );
}
