import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
    url: "https://webexperts.pk",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
