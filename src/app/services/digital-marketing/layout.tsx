import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Marketing",
  description: "Strategic digital marketing services including social media marketing, PPC, content marketing, and analytics.",
  openGraph: {
    title: "Digital Marketing | WebExperts",
    description: "Strategic digital marketing services including social media marketing, PPC, and analytics.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
