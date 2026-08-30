import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Design & Development",
  description: "Custom web design and development services. Modern, responsive websites built with cutting-edge technology.",
  openGraph: {
    title: "Web Design & Development | WebExperts",
    description: "Custom web design and development services that deliver modern, responsive websites.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
