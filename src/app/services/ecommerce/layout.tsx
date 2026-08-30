import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-commerce Web Development",
  description: "Powerful e-commerce solutions with secure checkout, inventory management, and seamless user experiences.",
  openGraph: {
    title: "E-commerce Web Development | WebExperts",
    description: "Powerful e-commerce solutions with secure checkout and seamless user experiences.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
