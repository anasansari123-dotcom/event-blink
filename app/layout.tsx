import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Layout from "./components/Layout";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Event Blink | We Drive Your Event – Premium Event Organizer",
  description:
    "Event Blink creates unforgettable celebrations. From birthday parties to award ceremonies, corporate events to weddings. Premium event planning with elegance and perfection.",
  keywords: [
    "event organizer",
    "event planning",
    "luxury events",
    "birthday parties",
    "wedding planning",
    "corporate events",
    "award ceremonies",
    "Event Blink",
  ],
  openGraph: {
    title: "Event Blink | We Drive Your Event",
    description: "Premium event organizing for unforgettable celebrations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} font-sans antialiased bg-[#0B1C3D] text-white`}>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
