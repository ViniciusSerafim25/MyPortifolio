import type { Metadata, Viewport } from "next";
import { Onest, Unbounded } from "next/font/google";
import { Topo } from "@/components/topo";
import { EnergiaProvider } from "@/context/energia-context";
import { LanguageProvider } from "@/context/language-context";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });
const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Vinicius Serafim, desenvolvedor full stack", template: "%s | Vinicius Serafim" },
  description:
    "Portfólio de Vinicius Serafim: sistemas web completos com C#, .NET, React e Next.js, da tela ao banco de dados.",
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${onest.variable} ${unbounded.variable} antialiased`} suppressHydrationWarning>
      <body>
        <LanguageProvider>
          <EnergiaProvider>
            <Topo />
            {children}
          </EnergiaProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
