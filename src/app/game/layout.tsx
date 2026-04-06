import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";

export default function GameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-navy-dark text-slate-100 selection:bg-gold/30 selection:text-gold">
      <Sidebar />
      <div className="flex flex-col flex-1 relative">
        <TopBar />
        <main className="flex-1 overflow-auto bg-transparent relative">
          <div className="mx-auto max-w-[1400px] w-full min-h-full p-6 md:p-10 space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
