import type { Metadata } from "next";
import { Palette, PenTool, Globe, ShoppingCart, Share2, Smartphone, Search, Server } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore our comprehensive range of professional digital services designed to help your business grow and succeed.",
};

const services = [
  {
    title: "Graphic Designing",
    description: "Creating visually stunning designs that communicate your brand's message effectively.",
    href: "/services/graphic-design",
    icon: Palette,
  },
  {
    title: "Logo Designing",
    description: "Unique, memorable logos that represent your brand identity.",
    href: "/services/graphic-design",
    icon: PenTool,
  },
  {
    title: "Web Design & Development",
    description: "Modern, responsive websites built with cutting-edge technology.",
    href: "/services/web-development",
    icon: Globe,
  },
  {
    title: "E-commerce Web Development",
    description: "Powerful online stores that drive sales and growth.",
    href: "/services/ecommerce",
    icon: ShoppingCart,
  },
  {
    title: "Social Media Marketing",
    description: "Strategic social media campaigns that engage your audience.",
    href: "/services/digital-marketing",
    icon: Share2,
  },
  {
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications.",
    href: "/services/mobile-app-development",
    icon: Smartphone,
  },
  {
    title: "Search Engine Optimization",
    description: "Data-driven SEO strategies to boost your online visibility.",
    href: "/services/seo",
    icon: Search,
  },
  {
    title: "Web Hosting",
    description: "Reliable, secure hosting solutions for your website.",
    href: "/services/web-hosting",
    icon: Server,
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Our Professional Services"
              subtitle="We offer a full suite of digital services to help your business thrive in the modern world. From design to development to marketing, we've got you covered."
              className="text-center"
            />
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <AnimateIn key={service.title} delay={index * 0.05}>
                <ServiceCard {...service} number={`0${index + 1}`} />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
