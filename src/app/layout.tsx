import type { Metadata } from "next";
import { DM_Mono, Inter, Just_Me_Again_Down_Here, Pixelify_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./pages.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "700"] });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["500"] });
const hand = Just_Me_Again_Down_Here({ variable: "--font-hand", subsets: ["latin"], weight: ["400"] });
const display = Pixelify_Sans({ variable: "--font-display", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  title: "Leeladhar Abburi · UX Designer",
  description:
    "UX designer shipping role-based enterprise products: a manufacturing ERP, a school platform and a district police portal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${hand.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
