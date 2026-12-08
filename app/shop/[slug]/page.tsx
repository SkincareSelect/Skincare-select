import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchProductsFromSupabase } from "@/app/lib/supabase/data-server";
import { ProductDetails } from "./product-details";
import { getProductPrice } from "@/app/lib/price-cut";
import { getProductPhoto } from "@/app/lib/product-image";
import { SITE_URL, createPageMetadata, serializeJsonLd } from "@/app/lib/seo";

const getCatalogue = cache(fetchProductsFromSupabase);

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

async function getProduct(slug: string) {
  const result = await getCatalogue();
  return {
    ...result,
    product: result.products.find((item) => item.slug === slug && !item.hidden),
  };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { product, error } = await getProduct(slug);

  if (error || !product) {
    return { title: "Product not found | Zhurie & Co", robots: { index: false, follow: false } };
  }

  const description = product.shortDescription || product.description;
  const image = getProductPhoto(product) ?? undefined;
  const title = `${product.name} | Zhurie & Co`;
  const pageMetadata = createPageMetadata(
    title,
    description,
    `/shop/${encodeURIComponent(product.slug)}`,
  );

  return {
    ...pageMetadata,
    openGraph: {
      ...pageMetadata.openGraph,
      images: image ? [{ url: image, alt: product.name }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const { products: catalogue, error, product } = await getProduct(slug);
  if (error) {
    return (
      <p className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900" role="alert">
        {error}
      </p>
    );
  }
  if (!product) notFound();

  const productUrl = new URL(
    `/shop/${encodeURIComponent(product.slug)}`,
    SITE_URL,
  ).toString();
  const productPhoto = getProductPhoto(product);
  const image = productPhoto ? new URL(productPhoto, `${SITE_URL}/`).toString() : undefined;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription || product.description,
    sku: product.sku,
    image: image ? [image] : undefined,
    brand: { "@type": "Brand", name: product.brand || "Zhurie & Co" },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "ZMW",
      price: getProductPrice(product).toFixed(2),
      availability: product.stock > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${SITE_URL}/#store` },
    },
  };
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Zhurie & Co",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Shop",
        item: `${SITE_URL}/shop`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbData) }}
      />
      <ProductDetails product={product} catalogue={catalogue} />
    </>
  );
}
