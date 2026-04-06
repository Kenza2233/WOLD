import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, ChevronRight } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#020617]">
      {/* Background Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/40 via-navy-dark/80 to-navy-dark" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center space-y-12 max-w-4xl px-4 animate-in fade-in duration-1000">
        <div className="space-y-4">
          <div className="flex items-center justify-center mb-8">
            <div className="p-4 rounded-full border-2 border-gold/20 bg-gold/5 animate-pulse">
              <Shield className="h-16 w-16 text-gold" />
            </div>
          </div>

          <h1 className="text-7xl md:text-9xl font-black tracking-[0.25em] text-gold drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]">
            SOVEREIGN
          </h1>
          <p className="text-xl md:text-2xl font-medium tracking-[0.5em] text-slate-400 uppercase">
            Panglima Negara
          </p>
        </div>

        <div className="w-24 h-[1px] bg-gold/30" />

        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md">
          <Link href="/game/dashboard" className="flex-1">
            <Button
              size="lg"
              className="w-full bg-gold hover:bg-gold/90 text-navy-dark font-black tracking-widest text-lg h-16 border-2 border-transparent hover:scale-105 transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)]"
            >
              MULAKAN PERMAINAN BARU
              <ChevronRight className="ml-2 h-6 w-6" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-8 pt-12 text-slate-500 font-mono text-xs tracking-tighter uppercase opacity-50">
          <div className="flex flex-col gap-1">
            <span className="text-gold/60 font-bold">Version</span>
            <span>Alpha 0.1.0</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-gold/60 font-bold">Region</span>
            <span>Asia Pacific</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-gold/60 font-bold">Engine</span>
            <span>Next.js 15+</span>
          </div>
        </div>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-gold/20" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-gold/20" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-gold/20" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-gold/20" />
    </main>
  );
}
