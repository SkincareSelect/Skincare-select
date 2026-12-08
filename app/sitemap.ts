import type { MetadataRoute } from "next";
import { fetchProductsFromSupabase } from "@/app/lib/supabase/data-server";
import { SITE_URL } from "@/app/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/shop",
    "/deals",
    "/about",
    "/contact",
    "/faq",
    "/returns",
    "/privacy",
    "/terms",
    "/referrals",
  ];
  const { products } = await fetchProductsFromSupabase();

  return [
    ...staticRoutes.map((route) => ({
      url: route === "" ? `${SITE_URL}/` : `${SITE_URL}${route}`,
      changeFrequency: route === "" ? "daily" as const : "weekly" as const,
    })),
    ...(products ?? [])
      .filter((product) => !product.hidden)
      .map((product) => ({
        url: `${SITE_URL}/shop/${encodeURIComponent(product.slug)}`,
        changeFrequency: "weekly" as const,
      })),
  ];
}
