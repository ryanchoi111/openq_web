import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-sans",
  weight: "100 1000",
  display: "swap",
});

const display = localFont({
  src: "./fonts/instrument-serif-latin.woff2",
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://openqapp.xyz"),
  title: "OpenQ | Rental workflow, handled",
  description:
    "OpenQ helps real estate agents organize rental inquiries, schedule tours, manage showings, and send applications from one place.",
  keywords: [
    "rental workflow",
    "real estate agent software",
    "tour scheduling",
    "rental lead management",
    "open house management",
  ],
  openGraph: {
    title: "OpenQ | Rental workflow, handled",
    description:
      "Turn rental inquiries into signed tenants without the busywork.",
    url: "https://openqapp.xyz",
    siteName: "OpenQ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenQ | Rental workflow, handled",
    description:
      "Turn rental inquiries into signed tenants without the busywork.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8fafc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
