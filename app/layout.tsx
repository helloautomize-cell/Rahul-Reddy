import type { Metadata, Viewport } from "next";
import { Antonio, Cormorant_Garamond, Manrope, Pinyon_Script } from "next/font/google";
import "./globals.css";

const cond = Antonio({ subsets: ["latin"], weight: ["100", "200", "300"], variable: "--f-cond", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--f-serif", display: "swap" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--f-script", display: "swap" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Dr Rahul Reddy G | Consultant Microsurgical Andrologist, Hyderabad",
  description:
    "Dr Rahul Reddy G, MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health. Founder of Androcare, Jubilee Hills, Hyderabad. Male fertility, microsurgery, sexual health and men's health.",
  openGraph: {
    title: "Dr Rahul Reddy G",
    description: "Consultant microsurgical andrologist. Founder, Androcare, Hyderabad.",
    images: ["/img/profile.webp"],
    type: "profile",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#061A21" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: "Dr Rahul Reddy G",
  medicalSpecialty: "Andrology",
  description: "Consultant microsurgical andrologist. MBBS, MS (Gen Surgery), DNB, Fellowship in Andrology & Men's Health.",
  telephone: "+91-83328-50090",
  address: { "@type": "PostalAddress", streetAddress: "Road No. 70, Jubilee Hills", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
  knowsLanguage: ["en", "te"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cond.variable} ${serif.variable} ${script.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
