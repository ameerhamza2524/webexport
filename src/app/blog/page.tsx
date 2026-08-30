import Link from "next/link";
import type { Metadata } from "next";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Blog",
  description: "Stay updated with the latest insights, tips, and trends in web development, design, and digital marketing.",
};

const blogPosts = [
  {
    title: "10 Tips for a Modern Website Design",
    category: "Web Design",
    excerpt: "Discover the essential design principles that make websites stand out in today's competitive digital landscape.",
    date: "Jan 15, 2024",
    slug: "modern-website-design-tips",
  },
  {
    title: "How SEO Can Grow Your Business",
    category: "SEO",
    excerpt: "Learn how search engine optimization can drive organic traffic and increase your revenue significantly.",
    date: "Jan 10, 2024",
    slug: "seo-grow-business",
  },
  {
    title: "Social Media Marketing Strategies for 2024",
    category: "Marketing",
    excerpt: "Explore the latest social media strategies that are delivering results for brands worldwide.",
    date: "Jan 5, 2024",
    slug: "social-media-marketing-strategies",
  },
  {
    title: "E-commerce Trends to Watch",
    category: "E-commerce",
    excerpt: "Stay ahead of the curve with these emerging e-commerce trends that are reshaping online retail.",
    date: "Dec 28, 2023",
    slug: "ecommerce-trends",
  },
  {
    title: "The Importance of Mobile-First Design",
    category: "Development",
    excerpt: "Why designing for mobile first is no longer optional and how to implement it effectively.",
    date: "Dec 20, 2023",
    slug: "mobile-first-design",
  },
  {
    title: "Building a Strong Brand Identity",
    category: "Design",
    excerpt: "A comprehensive guide to creating a brand identity that resonates with your target audience.",
    date: "Dec 15, 2023",
    slug: "building-brand-identity",
  },
];

const categoryColors: Record<string, string> = {
  "Web Design": "from-[#1FB6A6] to-[#2CC5B5]",
  SEO: "from-green-500 to-emerald-500",
  Marketing: "from-[#1FB6A6] to-[#252A5A]",
  "E-commerce": "from-orange-500 to-red-500",
  Development: "from-[#252A5A] to-[#1FB6A6]",
  Design: "from-[#1FB6A6] to-[#252A5A]",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Our Blog"
              subtitle="Stay updated with the latest insights, tips, and trends in web development, design, and digital marketing."
            />
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center dark:border-gray-700 dark:bg-gray-900/50">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Articles Coming Soon</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              We're working on creating valuable content for you. Stay tuned for expert insights and tips.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
