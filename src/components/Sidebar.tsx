"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useGame } from "@/context/GameContext";
import {
  LayoutDashboard,
  TrendingUp,
  Globe,
  Shield,
  Eye,
  Users,
  Building2,
  Pickaxe,
  Zap,
  Cpu,
  Newspaper,
  Scale,
  Vote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/game/dashboard" },
  { icon: TrendingUp, label: "Economy", href: "/game/economy" },
  { icon: Globe, label: "Diplomacy", href: "/game/diplomacy" },
  { icon: Shield, label: "Military", href: "/game/military" },
  { icon: Eye, label: "Intelligence", href: "/game/intelligence" },
  { icon: Users, label: "Cabinet", href: "/game/cabinet" },
  { icon: Building2, label: "Domestic", href: "/game/domestic" },
  { icon: Pickaxe, label: "Resources", href: "/game/resources" },
  { icon: Zap, label: "Energy", href: "/game/energy" },
  { icon: Cpu, label: "Technology", href: "/game/technology" },
  { icon: Newspaper, label: "Media", href: "/game/media" },
  { icon: Scale, label: "Laws", href: "/game/laws" },
  { icon: Vote, label: "Elections", href: "/game/elections" },
];

export function Sidebar({ className }: { className?: string }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const pathname = usePathname();
  const { state } = useGame();

  const nation = state.nations.find(n => n.id === state.selectedNationId);

  return (
    <div
      className={cn(
        "relative flex flex-col h-screen border-r border-gold/10 bg-navy-dark/95 backdrop-blur transition-all duration-300",
        collapsed ? "w-16" : "w-[260px]",
        className
      )}
    >
      <div className="flex h-14 items-center px-4 border-b border-gold/10">
        <Link href="/" className="flex items-center gap-2 font-bold text-gold">
          <span className="text-xl">{nation?.flag || "🏴"}</span>
          {!collapsed && <span className="tracking-tighter">SOVEREIGN</span>}
        </Link>
      </div>

      <ScrollArea className="flex-1 px-2 py-4">
        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 px-3",
                  pathname === item.href
                    ? "bg-gold/10 text-gold hover:bg-gold/20"
                    : "text-slate-400 hover:text-gold hover:bg-gold/5",
                  collapsed && "px-0 justify-center"
                )}
                title={collapsed ? item.label : undefined}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Button>
            </Link>
          ))}
        </nav>
      </ScrollArea>

      <div className="p-2 border-t border-gold/10">
        <Button
          variant="ghost"
          className="w-full justify-center text-slate-400 hover:text-gold"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </Button>
      </div>
    </div>
  );
}
