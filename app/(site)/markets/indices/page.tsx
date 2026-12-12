import type { Metadata } from "next";
import MarketPage from "@/components/markets/MarketPage";

export const metadata: Metadata = {
  title: "Indices",
  description: "Trade 20+ global indices, from the S&P 500 to the FTSE 100, on CapLink Markets. Tight spreads, nearly 24/5 pricing and index Leaders to mirror.",
  openGraph: {
    title: "Trade indices with CapLink Markets",
    description: "20+ global indices with tight spreads and no commission.",
    url: "https://caplinkmarkets.com/markets/indices",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "CapLink Markets — Mirror Trading Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trade indices with CapLink Markets",
    description: "20+ global indices with tight spreads and no commission.",
    images: ["/opengraph-image.png"],
  },
};

export default function Page() {
  return <MarketPage market="indices" />;
}
