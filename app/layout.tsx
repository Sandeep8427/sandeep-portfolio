import type { Metadata } from "next";
import "./globals.css";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { CursorGlow } from "@/components/effects/cursor-glow";
import { MotionProvider } from "@/components/providers/motion-provider";

const title = "Sandeep Singh | Shopify Developer & Engineer";
const description =
  "Shopify Developer with 4 years of experience across 60+ production stores, specializing in Liquid, Shopify OS 2.0, apps, APIs, and storefront performance.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sandeep-portfolio-ecom.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  },
  keywords: [
    "Shopify Developer",
    "Shopify Engineer",
    "Shopify Plus",
    "Liquid",
    "Shopify Performance Optimization",
    "Checkout Extensibility"
  ]
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sandeep Singh",
  jobTitle: "Shopify Developer",
  description,
  url: "https://sandeep-portfolio-ecom.vercel.app",
  sameAs: [
    "https://github.com/Sandeep8427",
    "https://www.linkedin.com/in/sandeep-singh-134b7a36b"
  ],
  knowsAbout: [
    "Shopify Theme Development",
    "Shopify Plus",
    "Shopify Liquid",
    "Shopify Functions",
    "Shopify APIs",
    "Shopify GraphQL",
    "Checkout Extensibility"
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="font-[var(--font-body)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <MotionProvider>
          <LenisProvider />
          <CursorGlow />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
