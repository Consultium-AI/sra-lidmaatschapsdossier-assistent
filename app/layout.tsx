import type { Metadata } from "next";
import { Inter, Inter_Tight, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import { DemoProvider } from "@/lib/store";
import TopNav from "@/components/TopNav";
import MailDrawer from "@/components/MailDrawer";

const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const mono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Lidmaatschapsdossier Assistent — SRA conceptdemo",
  description:
    "Conceptdemo: inschrijfformulier en personeelsbestand omzetten in één gecontroleerd lidmaatschapsdossier.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <DemoProvider>
          <TopNav />
          <main>{children}</main>
          <MailDrawer />
        </DemoProvider>
      </body>
    </html>
  );
}
