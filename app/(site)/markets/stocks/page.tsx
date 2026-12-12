import type { Metadata } from "next";
import MarketPage from "@/components/markets/MarketPage";

export const metadata: Metadata = {
  title: "Stocks",
  description: "Invest in 3,000+ global stocks commission-free on CapLink Markets. Fractional shares from $10, real-time prices, dividends and top Leaders to mirror.",
  openGraph: {
    title: "Trade stocks with CapLink Markets",
    description: "3,000+ global stocks, commission-free, from $10.",
    url: "https://caplinkmarkets.com/markets/stocks",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CapLink Markets — Mirror Trading Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trade stocks with CapLink Markets",
    description: "3,000+ global stocks, commission-free, from $10.",
    images: ["/opengraph-image.png"],
  },
};

export default function Page() {
  return <MarketPage market="stocks" />;
}
