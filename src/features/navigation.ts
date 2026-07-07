import {
  Bell,
  Bitcoin,
  BookOpen,
  Brain,
  Building2,
  ChartCandlestick,
  ChartLine,
  CircleDollarSign,
  Gauge,
  Landmark,
  Settings,
  TrendingDown,
  Waves,
} from "lucide-react";
import type { NavigationItem } from "@/types/navigation";

export const navigationItems: NavigationItem[] = [
  { title: "Dashboard", description: "Visão geral macro", href: "/", icon: Gauge },
  { title: "Daily Intelligence", description: "Resumo diário", href: "/daily-intelligence", icon: Brain },
  { title: "Global Liquidity", description: "Liquidez global", href: "/global-liquidity", icon: Waves },
  { title: "Monetary Policy", description: "Política monetária", href: "/monetary-policy", icon: Landmark },
  { title: "DXY", description: "Força do dólar", href: "/dxy", icon: CircleDollarSign },
  { title: "Fixed Income", description: "Renda fixa", href: "/fixed-income", icon: TrendingDown },
  { title: "Market", description: "Mercado", href: "/market", icon: ChartLine },
  { title: "Institutional Flow", description: "Fluxo institucional", href: "/institutional-flow", icon: Building2 },
  { title: "On-chain", description: "Dados on-chain", href: "/on-chain", icon: Bitcoin },
  { title: "Technical Structure", description: "Estrutura técnica", href: "/technical-structure", icon: ChartCandlestick },
  { title: "History", description: "Histórico", href: "/history", icon: BookOpen },
  { title: "Alerts", description: "Alertas", href: "/alerts", icon: Bell },
  { title: "Settings", description: "Configurações", href: "/settings", icon: Settings },
];
