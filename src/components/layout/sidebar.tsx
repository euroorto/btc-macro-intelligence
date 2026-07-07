"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { navigationItems } from "@/features/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  return <aside className={cn("sticky top-0 flex h-screen shrink-0 flex-col border-r border-border bg-sidebar p-4 transition-all", collapsed ? "w-24" : "w-72")}><div className="flex items-center justify-between gap-3 px-2"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-accent-blue font-bold">₿</div>{!collapsed && <div><p className="font-bold">BMI</p><p className="text-xs text-muted">Macro Intelligence</p></div>}</div><Button variant="ghost" className="h-9 w-9 px-0" onClick={() => setCollapsed((value) => !value)} aria-label="Recolher menu">{collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}</Button></div><nav className="mt-8 space-y-1">{navigationItems.map((item) => { const Icon = item.icon; const active = pathname === item.href; return <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground", active && "bg-white/10 text-foreground")} title={item.title}><Icon size={20} className="shrink-0" />{!collapsed && <span>{item.title}</span>}</Link>; })}</nav></aside>;
}
