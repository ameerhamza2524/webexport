import type { Metadata } from "next";
import PortfolioContent from "./portfolio-content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore our creative portfolio featuring web design, logo creation, and social media campaigns for clients across diverse industries.",
};

export default function PortfolioPage() {
  return <PortfolioContent />;
}
