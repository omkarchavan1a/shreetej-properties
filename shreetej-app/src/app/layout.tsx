import type { Metadata, Viewport } from "next";
import { Playfair_Display, Cormorant_Garamond, Raleway } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ChatWidget from "@/components/ChatWidget";


const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

// Explicit mobile viewport: full width, no auto-zoom, respect notched screens
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0d1b2a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shreetejproperties.com"),
  title: {
    default: "Shreetej Properties Builders & Developers | Sangamner Properties",
    template: "%s | Shreetej Properties",
  },
  description: "Total Real Estate Solution. Legally Secured. Best residential and commercial properties, land, and plots for sale in Sangamner. Trusted builders in Sangamner, Nashik, and Pune.",
  keywords: ["Sangamner properties", "real estate Sangamner", "buy plot in Sangamner", "flats in Sangamner", "builders in Sangamner", "Shreetej Properties", "commercial properties Sangamner", "Nashik properties"],
  verification: {
    google: "yWe-B2dWboZZqEC7BWYLgfzyCGXiIAv-jJ2ltrlgMFo",
  },
  other: {
    "google-adsense-account": "ca-pub-4859712483063735",
  },
  openGraph: {
    title: "Shreetej Properties Builders & Developers | Sangamner Properties",
    description: "Total Real Estate Solution. Discover the best properties in Sangamner.",
    url: "https://shreetejproperties.com",
    siteName: "Shreetej Properties",
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "name": "Shreetej Properties",
    "image": "https://shreetejproperties.com/assets/shreetej/new-logo.png",
    "url": "https://shreetejproperties.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Sangamner",
      "addressRegion": "Maharashtra",
      "addressCountry": "IN"
    },
    "description": "Total Real Estate Solution. Legally Secured. Best residential and commercial properties, land, and plots for sale in Sangamner."
  };

  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${cormorant.variable} ${raleway.variable} antialiased`}
      >
        <Preloader />
        <CustomCursor />
        {children}
        {/* Stacked bottom-right: WhatsApp bubble above gold Chat & Connect button */}
        <ChatWidget />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </body>
    </html>
  );
}
