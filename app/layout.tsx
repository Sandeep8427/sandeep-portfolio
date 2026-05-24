import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { CursorGlow } from "@/components/effects/cursor-glow";
import { PageLoader } from "@/components/effects/page-loader";

const title = "Sandeep Singh | Senior Shopify Developer Portfolio";
const description =
  "Senior Shopify Developer and Shopify Engineer portfolio focused on Liquid, Shopify Plus, performance optimization, checkout extensibility, and scalable ecommerce implementation.";

const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading"
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sandeep-shopify-portfolio.dev"),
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
    <html lang="en" className={`${heading.variable} ${body.variable} dark`}>
      <body className="font-[var(--font-body)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <LenisProvider />
        <CursorGlow />
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
