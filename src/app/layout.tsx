import type { Metadata, Viewport } from "next";
import { Anton, Kaushan_Script, Nunito, Outfit } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { brand } from "@/lib/site";

const display = Anton({ variable: "--nf-display", subsets: ["latin"], weight: "400", display: "swap" });
const body = Outfit({ variable: "--nf-body", subsets: ["latin"], display: "swap" });
const nunito = Nunito({ variable: "--nf-nunito", subsets: ["latin"], display: "swap" });
const script = Kaushan_Script({ variable: "--nf-script", subsets: ["latin"], weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:5002"),
  title: `${brand.name} | Authentic Kerala Banana Chips Fried in Coconut Oil`,
  description:
    "Super-thin Nendran banana chips, fried in small batches in 100% pure coconut oil. Original salted, Malabar pepper, sharkara varatti and kanthari chilli, straight from God's Own Country.",
  keywords: ["kerala banana chips", "nendran chips", "upperi", "coconut oil chips", "sharkara varatti", "onam snacks"],
  openGraph: {
    title: `${brand.name}: Kerala Banana Chips`,
    description: "Super-thin. Coconut-oil fried. Straight from God's Own Country.",
    images: ["/images/chips-heap.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6B21A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${script.variable} ${nunito.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
