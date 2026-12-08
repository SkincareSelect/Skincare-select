import type { Metadata } from "next";
import { createPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Shop Lifestyle Essentials in Zambia | Zhurie & Co",
  "Explore Zhurie & Co's considered lifestyle collection in Zambia, including fashion, fragrances, beauty, accessories, home and everyday essentials.",
  "/shop",
);

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
