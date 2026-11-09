import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BTCCO - Free Bitcoin & Crypto Tools",
  description:
    "Professional-grade Bitcoin and cryptocurrency tools — completely free. BTC profit calculator, Satoshi converter, mining profitability, DCA calculator, and more. No sign-up required.",
  keywords: [
    "bitcoin calculator",
    "crypto tools",
    "satoshi converter",
    "btc profit calculator",
    "mining profitability",
    "bitcoin price",
    "crypto ROI",
    "free crypto tools",
  ],
  metadataBase: new URL("https://btcco.online"),
  openGraph: {
    title: "BTCCO - Free Bitcoin & Crypto Tools",
    description:
      "Professional-grade Bitcoin and cryptocurrency tools — completely free.",
    url: "https://btcco.online",
    siteName: "BTCCO",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BTCCO - Free Bitcoin & Crypto Tools Suite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO - Free Bitcoin & Crypto Tools",
    description:
      "Professional-grade Bitcoin and cryptocurrency tools — completely free.",
    images: ["/twitter-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "grOJYRBZMuxKV-vJe7igMZvSqrAKN02D50FG484sa1w",
  },
};

import Header from "@/components/Header";
import Footer from "@/components/Footer";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6439602694273212"
          crossOrigin="anonymous"
        />
        {/* Google Tag Manager / Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NTGZ6LDW"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NTGZ6LDW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
