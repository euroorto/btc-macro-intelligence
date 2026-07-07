import { Badge } from "@/components/ui/badge";

export function PageHeader({ title, description }: { title: string; description: string }) {
  return <header className="flex items-start justify-between gap-6"><div><Badge>Sprint 0 · Fundação</Badge><h1 className="mt-4 text-3xl font-bold tracking-tight">{title}</h1><p className="mt-2 max-w-3xl text-muted">{description}</p></div></header>;
}
