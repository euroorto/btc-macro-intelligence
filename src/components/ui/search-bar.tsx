import { Search } from "lucide-react";

export function SearchBar() {
  return <label className="flex h-11 min-w-80 items-center gap-3 rounded-xl border border-border bg-card px-4 text-muted"><Search size={18} /><input className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted" placeholder="Pesquisar na plataforma" /></label>;
}
