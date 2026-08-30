import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "WebExperts - Premium Digital Agency",
    template: "%s | WebExperts",
  },
  description:
    "WebExperts is a premium Pakistani IT & Digital Agency offering web development, graphic design, e-commerce, mobile app development, digital marketing, SEO, and web hosting services.",
  keywords: [
    "web development",
    "digital agency",
    "graphic design",
    "ecommerce",
    "mobile app development",
    "SEO",
    "digital marketing",
    "web hosting",
    "Pakistan IT company",
  ],
  openGraph: {
    title: "WebExperts - Premium Digital Agency",
    description:
      "We build digital experiences that grow your business. Professional web development, design, and marketing solutions.",
    url: "https://webexperts.com.pk",
    siteName: "WebExperts",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col font-sans" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
