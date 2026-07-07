import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex rounded-full border border-border bg-white/5 px-3 py-1 text-xs font-medium text-muted", className)} {...props} />;
}
