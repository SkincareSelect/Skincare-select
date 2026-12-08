import { createPageMetadata } from "@/app/lib/seo";

export const metadata = createPageMetadata(
  "Offers & Deals | Zhurie & Co Zambia",
  "Explore current offers on selected fashion, fragrance, beauty and lifestyle products from Zhurie & Co in Zambia.",
  "/deals",
);

export default function DealsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
