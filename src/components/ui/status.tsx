import { cn } from "@/utils/cn";

export function Status({ label, tone = "neutral" }: { label: string; tone?: "neutral" | "positive" | "negative" | "warning" }) {
  return <span className="inline-flex items-center gap-2 text-sm text-muted"><span className={cn("h-2 w-2 rounded-full", tone === "positive" && "bg-positive", tone === "negative" && "bg-negative", tone === "warning" && "bg-accent-yellow", tone === "neutral" && "bg-muted")} />{label}</span>;
}
