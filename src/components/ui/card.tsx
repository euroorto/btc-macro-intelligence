import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-2xl border border-border bg-card shadow-2xl shadow-black/10", className)} {...props} />;
}

export function CardPremium({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <Card className={cn("bg-gradient-to-br from-card to-sidebar ring-1 ring-white/5", className)} {...props} />;
}

export function CardMetric({ title, value = "—", description }: { title: string; value?: string; description: string }) {
  return <Card className="p-5"><p className="text-sm text-muted">{title}</p><p className="mt-3 text-3xl font-bold">{value}</p><p className="mt-2 text-sm text-muted">{description}</p></Card>;
}

export function CardChart({ title, children }: { title: string; children?: ReactNode }) {
  return <Card className="p-5"><h3 className="font-semibold">{title}</h3><div className="mt-4 flex h-64 items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted">{children ?? "Área reservada para visualização futura"}</div></Card>;
}

export function CardAlert({ title, description }: { title: string; description: string }) {
  return <Card className="border-accent-yellow/40 p-5"><p className="font-semibold text-accent-yellow">{title}</p><p className="mt-2 text-sm text-muted">{description}</p></Card>;
}
