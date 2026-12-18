import type { Metadata, Viewport } from "next";
import { Antonio, Cormorant_Garamond, Manrope, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { absoluteUrl, site, siteOrigin } from "@/lib/site";
import { structuredDataJson } from "@/lib/structured-data";

const cond = Antonio({ subsets: ["latin"], weight: ["100", "200", "300"], variable: "--f-cond", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--f-serif", display: "swap" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--f-script", display: "swap" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-sans", display: "swap" });

const ogImage = {
  url: "/img/og-dr-rahul-reddy.png",
  width: 1200,
  height: 630,
  alt: "Dr Rahul Reddy G, consultant microsurgical andrologist and founder of Androcare, Hyderabad",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.schemaName, url: siteOrigin }],
  creator: site.schemaName,
  publisher: site.schemaName,
  keywords: [
    "Dr Rahul Reddy",
    "andrologist Hyderabad",
    "microsurgical andrologist",
    "male fertility Hyderabad",
    "men's health Hyderabad",
    "Androcare Jubilee Hills",
  ],
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": [{ url: "/index.md", title: "Markdown mirror" }],
      "text/plain": [
        { url: "/llms.txt", title: "LLM guide" },
        { url: "/llms-full.txt", title: "Complete machine-readable content" },
      ],
    },
  },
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
    title: site.name,
    description: site.socialDescription,
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    type: "profile",
    images: [ogImage],
    emails: [site.email],
    phoneNumbers: [site.phoneDisplay],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.socialDescription,
    images: [ogImage],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#061A21" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cond.variable} ${serif.variable} ${script.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson }} />
      </body>
    </html>
  );
}
