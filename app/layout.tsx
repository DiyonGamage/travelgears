import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { products, site } from "@/lib/data";
import CartProvider from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const display = localFont({
  src: "./fonts/archivo-latin-var.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "./fonts/manrope-latin-var.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-body",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://travelgears.lk";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const ogImage = `${basePath}/og.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Travelgears — Camping gear & guided escapes, Sri Lanka",
    template: "%s · Travelgears",
  },
  description:
    "Rent trail-tested camping gear and join guided escapes across Sri Lanka. Tents, packs, shells, sleep systems and expert advice from our shop in Kahawatta. Est. 2021.",
  keywords: [
    "camping gear Sri Lanka",
    "camping equipment rental Sri Lanka",
    "tent rental Sri Lanka",
    "guided camping Sri Lanka",
    "camping Rathnapura",
    "Kahawatta camping",
    "Hawagala camping",
    "Travelgears",
    "hiking gear Sri Lanka",
    "backpack rental Sri Lanka",
  ],
  authors: [{ name: "Travelgears" }],
  creator: "Travelgears",
  alternates: { canonical: `${basePath}/` },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: `${basePath}/`,
    siteName: "Travelgears",
    title: "Travelgears — Just feel it.",
    description:
      "Trail-tested camping gear and guided escapes in the Sri Lankan hills. Rent or own, from our shop in Kahawatta.",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Travelgears — camping gear and guided escapes, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Travelgears — Just feel it.",
    description:
      "Trail-tested camping gear and guided escapes in the Sri Lankan hills.",
    images: [ogImage],
  },
  icons: {
    icon: [
      { url: `${basePath}/icon-512.png`, type: "image/png", sizes: "512x512" },
      { url: `${basePath}/favicon-32.png`, type: "image/png", sizes: "32x32" },
    ],
    apple: `${basePath}/apple-icon.png`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#E5F0F5",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SportingGoodsStore",
      "@id": "https://travelgears.lk/#store",
      name: "Travelgears",
      alternateName: "TRAVELGEARS",
      description:
        "Camping equipment rental and guided camping escapes across Sri Lanka. Tents, packs, sleeping systems, rain shells, stoves and camp essentials, plus guided overnights.",
      url: "https://travelgears.lk",
      image: "https://travelgears.lk/og.jpg",
      logo: "https://travelgears.lk/icon-512.png",
      telephone: site.phoneTel,
      email: site.email,
      priceRange: "LKR",
      foundingDate: "2021",
      currenciesAccepted: "LKR",
      paymentAccepted: "Cash, Bank transfer",
      address: {
        "@type": "PostalAddress",
        streetAddress: "No 34",
        addressLocality: "Kahawatta",
        addressRegion: "Rathnapura",
        postalCode: "70150",
        addressCountry: "LK",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 6.5661,
        longitude: 80.571,
      },
      areaServed: [
        { "@type": "Country", name: "Sri Lanka" },
        { "@type": "AdministrativeArea", name: "Ratnapura District" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "04:00",
          closes: "22:00",
        },
      ],
      sameAs: [
        site.socials.facebook,
        site.socials.instagram,
        site.socials.youtube,
        site.socials.tiktok,
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://travelgears.lk/#website",
      url: "https://travelgears.lk",
      name: "Travelgears",
      inLanguage: "en",
      publisher: { "@id": "https://travelgears.lk/#store" },
    },
    {
      "@type": "ItemList",
      name: "Travelgears rental kit",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.name,
          description: product.subtitle,
          image: `https://travelgears.lk${product.image}`,
          category: product.label,
          offers: {
            "@type": "Offer",
            priceCurrency: "LKR",
            price: product.price,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: product.price,
              priceCurrency: "LKR",
              unitText: "per day",
            },
            availability: "https://schema.org/InStock",
            seller: { "@id": "https://travelgears.lk/#store" },
          },
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <div id="top" />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <CartProvider>
          <Header />
          {children}
          <Footer />
        </CartProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
