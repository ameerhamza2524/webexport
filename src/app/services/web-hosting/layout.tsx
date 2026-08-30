import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Hosting",
  description: "Reliable, secure web hosting solutions with 24/7 support, SSL certificates, and fast performance.",
  openGraph: {
    title: "Web Hosting | WebExperts",
    description: "Reliable, secure web hosting solutions with 24/7 support and fast performance.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
