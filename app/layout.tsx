import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { MobileCta, SiteFooter } from "@/components/SiteFooter";
import { SiteMotion } from "@/components/SiteMotion";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-urbanist",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Ndolo — Trouve ton ndolo", template: "%s · Ndolo" },
  description:
    "Des rencontres chaleureuses, directes, sans prise de tête. Swipe, matche, discute, où que tu sois dans le monde.",
  applicationName: "Ndolo",
};

export const viewport: Viewport = {
  themeColor: "#FFF5EE",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={urbanist.variable}>
      <body>
        <div className="nd-root">
          <SiteHeader />
          {children}
          <MobileCta />
          <SiteFooter />
        </div>
        <SiteMotion />
      </body>
    </html>
  );
}
