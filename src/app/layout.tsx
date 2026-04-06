import type { Metadata } from "next";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GameProvider } from "@/context/GameContext";

export const metadata: Metadata = {
  title: "SOVEREIGN",
  description: "Panglima Negara - Dark strategy game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ms"
      className="dark h-full antialiased font-sans"
    >
      <body className="min-h-full flex flex-col">
        <GameProvider>
          <TooltipProvider>
            {children}
          </TooltipProvider>
        </GameProvider>
      </body>
    </html>
  );
}
