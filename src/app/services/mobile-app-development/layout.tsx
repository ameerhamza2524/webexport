import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile App Development",
  description: "Native and cross-platform mobile application development for iOS and Android.",
  openGraph: {
    title: "Mobile App Development | WebExperts",
    description: "Native and cross-platform mobile application development for iOS and Android.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
