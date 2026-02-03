import "./globals.css";
import type { Metadata } from "next";
import { BreathProvider } from "@/components/BreathProvider";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";
import { HalftoneBackdrop } from "@/components/HalftoneBackdrop";

export const metadata: Metadata = {
  title: "LrrK — Spatial Design & Development",
  description: "Spatial systems, built end-to-end: research, design, deployment."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink">
        <BreathProvider>
          <HalftoneBackdrop />
          <div className="relative z-10">
            <TopNav />
            <main>{children}</main>
            <Footer />
          </div>
        </BreathProvider>
      </body>
    </html>
  );
}
