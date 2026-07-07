import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export function AppShell({ children }: { children: ReactNode }) {
  return <div className="flex min-h-screen"><Sidebar /><div className="min-w-0 flex-1"><Topbar /><main className="p-8">{children}</main></div></div>;
}
