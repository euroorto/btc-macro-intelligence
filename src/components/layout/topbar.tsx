import { Bell, UserCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/ui/search-bar";

export function Topbar() {
  return <div className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-border bg-background/80 px-8 backdrop-blur"><div><p className="text-sm text-muted">BTC Macro Intelligence</p><p className="font-semibold">Financial Workspace</p></div><div className="flex items-center gap-3"><SearchBar /><Button variant="outline" className="h-11 w-11 px-0" aria-label="Notificações"><Bell size={18} /></Button><Button variant="outline" className="h-11 gap-2"><UserCircle size={18} />Perfil</Button></div></div>;
}
