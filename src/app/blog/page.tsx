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
  "Web Design": "from-blue-500 to-cyan-500",
  SEO: "from-green-500 to-emerald-500",
  Marketing: "from-blue-500 to-indigo-500",
  "E-commerce": "from-orange-500 to-red-500",
  Development: "from-indigo-500 to-blue-500",
  Design: "from-blue-500 to-indigo-500",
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
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <AnimateIn key={post.slug} delay={index * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className={`h-full w-full bg-gradient-to-br ${
                        categoryColors[post.category] || "from-gray-500 to-gray-600"
                      } opacity-80 transition-transform duration-500 group-hover:scale-105`}
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800 backdrop-blur-sm dark:bg-black/70 dark:text-gray-200">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mb-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                      {post.date}
                    </p>
                    <h3 className="mb-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                      {post.title}
                    </h3>
                    <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Read More
                      <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
