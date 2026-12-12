import type { Metadata } from "next";
import MarketPage from "@/components/markets/MarketPage";

export const metadata: Metadata = {
  title: "ETFs",
  description: "Invest in 300+ ETFs covering every major index, sector and theme on CapLink Markets. Commission-free, from $10, with recurring investments.",
  openGraph: {
    title: "Invest in ETFs with CapLink Markets",
    description: "300+ ETFs, commission-free, from $10.",
    url: "https://caplinkmarkets.com/markets/etfs",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CapLink Markets — Mirror Trading Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Invest in ETFs with CapLink Markets",
    description: "300+ ETFs, commission-free, from $10.",
    images: ["/opengraph-image.png"],
  },
};

export default function Page() {
  return <MarketPage market="etfs" />;
}
