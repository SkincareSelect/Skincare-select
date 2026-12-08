import type { Metadata } from "next";

export const SITE_URL = "https://zhurieandco.shop";
export const SITE_NAME = "Zhurie & Co";
export const BRAND_DESCRIPTION =
  "Zhurie & Co is a Zambian premium lifestyle retail brand offering a considered collection of fashion, fragrances, beauty, accessories, home and everyday essentials.";
export const HOME_TITLE = "Zhurie & Co | Premium Lifestyle Store in Zambia";
export const HOME_DESCRIPTION =
  "Discover Zhurie & Co, a Zambian lifestyle retail brand offering thoughtfully selected fashion, fragrances, beauty, accessories, home and everyday essentials. Shop online at zhurieandco.shop.";

export const SOCIAL_PROFILE_URLS = [
  "https://www.facebook.com/share/1E3RQz4dUc/",
  "https://www.instagram.com/zhurieandco.shop?bqrl=MXZlMGxyampyaGNpYg==",
  "https://www.tiktok.com/@zhurieandco?_r=1&_t=ZS-9C1ZMb0OWXM",
] as const;

const logoUrl = new URL("/zhurie-co-avatar.png", SITE_URL).toString();

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
        width: 512,
        height: 512,
      },
      description: BRAND_DESCRIPTION,
      areaServed: { "@type": "Country", name: "Zambia" },
      sameAs: SOCIAL_PROFILE_URLS,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: "+260954035093",
          email: "zhurieandco.offers@gmail.com",
          areaServed: "ZM",
          availableLanguage: "English",
        },
        {
          "@type": "ContactPoint",
          contactType: "WhatsApp support",
          telephone: "+260973970079",
          areaServed: "ZM",
          availableLanguage: "English",
        },
      ],
    },
    {
      "@type": "OnlineStore",
      "@id": `${SITE_URL}/#store`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: logoUrl,
      description: BRAND_DESCRIPTION,
      areaServed: { "@type": "Country", name: "Zambia" },
      currenciesAccepted: "ZMW",
      sameAs: SOCIAL_PROFILE_URLS,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export function createPageMetadata(
  title: string,
  description: string,
  canonicalPath: string,
): Metadata {
  const url = new URL(canonicalPath, SITE_URL).toString();

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath === "/" ? `${SITE_URL}/` : canonicalPath,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: "en_ZM",
      images: [
        {
          url: "/zhurie-co-avatar.png",
          width: 512,
          height: 512,
          alt: "Zhurie & Co logo",
        },
      ],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: ["/zhurie-co-avatar.png"],
    },
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
