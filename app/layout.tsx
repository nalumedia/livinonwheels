import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { BRAND } from "@/lib/brand";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: `${BRAND.name} · ${BRAND.tagline}`,
    template: `%s · ${BRAND.name}`,
  },
  description:
    "Trips, camps, rigs, and gear from life on the road. It's a beautiful world. Get out there!",
  icons: {
    icon: BRAND.favicon,
  },
  openGraph: {
    title: BRAND.name,
    description: BRAND.tagline,
    url: BRAND.siteUrl,
    siteName: BRAND.name,
    images: [{ url: BRAND.logo }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
