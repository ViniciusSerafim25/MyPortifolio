import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/language-context";
import { PortfolioMotionProvider } from "@/components/motion/reveal";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vinicius Serafim | Full Stack Developer",
  description:
    "Portfólio profissional de Vinicius Serafim — Desenvolvedor Full Stack especializado em C#, .NET, ASP.NET Core, React, Next.js, TypeScript e SQL Server.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#06070c] text-slate-100">
        <LanguageProvider>
          <PortfolioMotionProvider>{children}</PortfolioMotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
