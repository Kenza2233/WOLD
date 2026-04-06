"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useGame } from "@/context/GameContext";
import {
  Coins,
  Smile,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  LucideIcon,
} from "lucide-react";

export function TopBar() {
  const { state, dispatch } = useGame();

  const handleNextTurn = () => {
    dispatch({ type: "NEXT_TURN" });
  };

  // Calculate some display values
  const treasuryValue = state.economy.foreignReserves / 1000000; // in Millions for display

  return (
    <header className="h-14 border-b border-gold/10 bg-navy-dark/95 backdrop-blur-md sticky top-0 z-50 flex items-center px-6 gap-6">
      <Link href="/game/dashboard" className="flex items-center gap-2 group">
        <ShieldCheck className="h-6 w-6 text-gold group-hover:scale-110 transition-transform" />
        <span className="font-bold tracking-widest text-gold text-lg hidden sm:block">
          SOVEREIGN
        </span>
      </Link>

      <div className="flex-1 flex items-center gap-6 overflow-hidden">
        <div className="flex items-center justify-center border-x border-gold/5 px-4 min-w-[200px]">
          <span className="text-sm font-bold text-slate-200 tracking-wide">
            Tahun {state.year} • Bulan {state.month}
          </span>
        </div>

        <div className="flex items-center gap-2 group">
          <Coins className="h-4 w-4 text-gold" />
          <span className="text-lg font-mono font-bold text-slate-100">
            ${treasuryValue.toLocaleString()}M
          </span>
          <Badge variant="outline" className="bg-emerald/10 text-emerald border-emerald/20 text-[10px] h-5">
            +{ (state.economy.revenue - state.economy.spending) > 0 ? ((state.economy.revenue - state.economy.spending)/1000000).toFixed(1) : 0 }M
          </Badge>
        </div>

        <div className="hidden lg:flex items-center gap-6 flex-1 max-w-md">
          <StatBar icon={Smile} label="Happiness" value={state.happiness} color="bg-emerald" />
          <StatBar icon={ShieldCheck} label="Stability" value={state.stability} color="bg-gold" />
          <StatBar icon={TrendingUp} label="Economy" value={state.economy.gdpGrowth * 10} color="bg-blue-500" />
        </div>
      </div>

      <Button
        onClick={handleNextTurn}
        className="bg-gold text-navy-dark hover:bg-gold/90 font-bold uppercase tracking-widest text-xs px-6"
      >
        Next Turn
        <ChevronRight className="h-4 w-4 ml-1" />
      </Button>
    </header>
  );
}

function StatBar({ icon: Icon, label, value, color }: { icon: LucideIcon, label: string, value: number, color: string }) {
  return (
    <div className="flex flex-col gap-1 flex-1">
      <div className="flex justify-between items-center px-1">
        <div className="flex items-center gap-1.5">
          <Icon className="h-3 w-3 text-slate-400" />
          <span className="text-[10px] uppercase text-slate-500 font-bold tracking-tight">{label}</span>
        </div>
        <span className="text-[10px] font-mono text-slate-300">{value.toFixed(0)}%</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden border border-white/5">
        <div
          className={cn("h-full transition-all duration-1000", color)}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}
