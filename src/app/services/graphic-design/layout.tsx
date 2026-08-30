import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Graphic Designing",
  description: "Professional graphic design services including brand identity, marketing materials, social media graphics, and print design. Transform your brand with stunning visuals.",
  openGraph: {
    title: "Graphic Designing | WebExperts",
    description: "Professional graphic design services that communicate your brand message effectively.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
