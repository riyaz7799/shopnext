// ============================================================
// SHOPNEXT — SEO Utilities (Meta Tags + JSON-LD)
// ============================================================

import { Metadata } from "next";
import { Product, SEOMeta, JSONLDProduct } from "@/types";

const SITE_NAME = "ShopNext";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://shopnext.vercel.app";
const SITE_DESCRIPTION =
  "ShopNext — Premium e-commerce platform offering the best products at unbeatable prices. Fast delivery, easy returns, trusted by thousands.";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.jpg`;
const TWITTER_HANDLE = "@shopnext";

// ------------------------------------------------------------
// Base metadata for layout.tsx
// ------------------------------------------------------------

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Premium Online Shopping`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "online shopping",
    "e-commerce",
    "electronics",
    "clothing",
    "jewellery",
    "best deals",
    "free shipping",
    "shopnext",
  ],
  authors: [{ name: "ShopNext Team", url: SITE_URL }],
  creator: "ShopNext",
  publisher: "ShopNext Inc.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Premium Online Shopping`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "ShopNext — Premium Online Shopping",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: `${SITE_NAME} — Premium Online Shopping`,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-US": SITE_URL,
    },
  },
};

// ------------------------------------------------------------
// Generate metadata for product detail page
// ------------------------------------------------------------

export function generateProductMetadata(product: Product): Metadata {
  const title = product.title;
  const description = product.description.slice(0, 155).trim() + "...";
  const url = `${SITE_URL}/products/${product.id}`;
  const categoryLabel = formatCategoryForSEO(product.category);

  return {
    title,
    description,
    keywords: [
      product.title,
      product.category,
      categoryLabel,
      "buy online",
      "best price",
      `${product.category} online`,
      "shopnext",
    ],
    openGraph: {
      type: "website",
      url,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: product.image,
          width: 800,
          height: 800,
          alt: product.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [product.image],
    },
    alternates: {
      canonical: url,
    },
  };
}

// ------------------------------------------------------------
// Generate metadata for category/product listing page
// ------------------------------------------------------------

export function generateCategoryMetadata(category: string): Metadata {
  const label = formatCategoryForSEO(category);
  const title = `${label} — Shop Online`;
  const description = `Explore our collection of ${label.toLowerCase()} at ShopNext. Find the best products with great prices and fast delivery.`;
  const url = `${SITE_URL}/products?category=${encodeURIComponent(category)}`;

  return {
    title,
    description,
    keywords: [
      label,
      `${label} online`,
      `buy ${label}`,
      `${label} deals`,
      `${label} shopnext`,
    ],
    openGraph: {
      type: "website",
      url,
      title: `${title} | ${SITE_NAME}`,
      description,
    },
    twitter: {
      card: "summary",
      title: `${title} | ${SITE_NAME}`,
      description,
    },
    alternates: {
      canonical: url,
    },
  };
}

// ------------------------------------------------------------
// Generate metadata for search results page
// ------------------------------------------------------------

export function generateSearchMetadata(query: string, count: number): Metadata {
  const title = query
    ? `Search results for "${query}" — ${count} products found`
    : "Search Products";
  const description = query
    ? `Found ${count} products matching "${query}" on ShopNext. Browse our complete collection of electronics, clothing, jewellery, and more.`
    : "Search for products on ShopNext. Find electronics, clothing, jewellery, and more at great prices.";

  return {
    title,
    description,
    robots: {
      index: false,
      follow: true,
    },
  };
}

// ------------------------------------------------------------
// Generate metadata for account page
// ------------------------------------------------------------

export const accountMetadata: Metadata = {
  title: "My Account",
  description: "Manage your ShopNext account — view orders, wishlists, and profile.",
  robots: {
    index: false,
    follow: false,
  },
};

// ------------------------------------------------------------
// Generate metadata for cart page
// ------------------------------------------------------------

export const cartMetadata: Metadata = {
  title: "Shopping Cart",
  description: "Review items in your ShopNext shopping cart before checkout.",
  robots: {
    index: false,
    follow: false,
  },
};

// ------------------------------------------------------------
// Generate metadata for checkout page
// ------------------------------------------------------------

export const checkoutMetadata: Metadata = {
  title: "Checkout",
  description: "Complete your purchase securely on ShopNext.",
  robots: {
    index: false,
    follow: false,
  },
};

// ------------------------------------------------------------
// JSON-LD — Product structured data
// ------------------------------------------------------------

export function generateProductJSONLD(product: Product): JSONLDProduct {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.image,
    sku: `SKU-${product.id}`,
    brand: {
      "@type": "Brand",
      name: "ShopNext",
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/products/${product.id}`,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating.rate,
      reviewCount: product.rating.count,
    },
  };
}

// ------------------------------------------------------------
// JSON-LD — Website/Organization structured data
// ------------------------------------------------------------

export function generateOrganizationJSONLD(): object {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [
      "https://twitter.com/shopnext",
      "https://instagram.com/shopnext",
      "https://facebook.com/shopnext",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-800-SHOPNEXT",
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: "English",
    },
  };
}

// ------------------------------------------------------------
// JSON-LD — Breadcrumb structured data
// ------------------------------------------------------------

export function generateBreadcrumbJSONLD(
  items: { name: string; url: string }[]
): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

// ------------------------------------------------------------
// JSON-LD — WebSite with SearchAction
// ------------------------------------------------------------

export function generateWebsiteJSONLD(): object {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// ------------------------------------------------------------
// JSON-LD — ItemList for category pages
// ------------------------------------------------------------

export function generateItemListJSONLD(
  products: Product[],
  categoryName: string
): object {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${formatCategoryForSEO(categoryName)} on ShopNext`,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/products/${product.id}`,
      name: product.title,
      image: product.image,
    })),
  };
}

// ------------------------------------------------------------
// Helper: format category name for SEO
// ------------------------------------------------------------

export function formatCategoryForSEO(category: string): string {
  const map: Record<string, string> = {
    electronics: "Electronics",
    jewelery: "Jewellery",
    "men's clothing": "Men's Clothing",
    "women's clothing": "Women's Clothing",
  };
  return map[category] || category.charAt(0).toUpperCase() + category.slice(1);
}

// ------------------------------------------------------------
// Helper: build canonical URL
// ------------------------------------------------------------

export function buildCanonicalUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

// ------------------------------------------------------------
// Helper: truncate description for meta tags
// ------------------------------------------------------------

export function truncateDescription(text: string, maxLength: number = 155): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3).trim() + "...";
}
