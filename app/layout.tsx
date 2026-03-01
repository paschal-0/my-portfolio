import type { Metadata } from "next";
import { MotionOrchestrator } from "@/components/motion/motion-orchestrator";
import { FloatingBuildCta } from "@/components/site/floating-build-cta";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono"
});

export const metadata: Metadata = {
  title: "Paschal Okafor | Technical Founder & Systems Architect",
  description:
    "I architect and build scalable digital platforms across fintech, fleet, procurement, streaming, and Web3."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} bg-background-light font-display text-slate-900 selection:bg-primary/30 dark:bg-background-dark dark:text-slate-100`}
      >
        <MotionOrchestrator />
        {children}
        <FloatingBuildCta />
      </body>
    </html>
  );
}
