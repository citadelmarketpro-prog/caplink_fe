import type { Metadata } from "next";
import MarketPage from "@/components/markets/MarketPage";

export const metadata: Metadata = {
  title: "Crypto",
  description: "Buy, sell, stake and transfer 150+ cryptoassets on CapLink Markets. Clear pricing, free custody and crypto Leaders to mirror.",
  openGraph: {
    title: "Trade crypto with CapLink Markets",
    description: "150+ cryptoassets on one regulated platform.",
    url: "https://caplinkmarkets.com/markets/crypto",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CapLink Markets — Mirror Trading Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trade crypto with CapLink Markets",
    description: "150+ cryptoassets on one regulated platform.",
    images: ["/opengraph-image.png"],
  },
};

export default function Page() {
  return <MarketPage market="crypto" />;
}
