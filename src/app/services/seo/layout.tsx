import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Engine Optimization",
  description: "Data-driven SEO strategies to boost your online visibility, search rankings, and organic traffic.",
  openGraph: {
    title: "Search Engine Optimization | WebExperts",
    description: "Data-driven SEO strategies to boost your online visibility and organic traffic.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
