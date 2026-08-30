"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import PortfolioCard from "@/components/PortfolioCard";

const categories = ["All", "Websites", "Logo Design", "Social Media"] as const;

type Category = (typeof categories)[number];

interface Project {
  title: string;
  category: Exclude<Category, "All">;
  href: string;
}

const projects: Project[] = [
  { title: "Delta", category: "Websites", href: "#" },
  { title: "CMWORKS", category: "Websites", href: "#" },
  { title: "Upscale Whipz", category: "Websites", href: "#" },
  { title: "Sam Jose", category: "Logo Design", href: "#" },
  { title: "Iconic Pro PC Gear", category: "Websites", href: "#" },
  { title: "Netrotechsol", category: "Websites", href: "#" },
  { title: "Bhatti Associates", category: "Social Media", href: "#" },
  { title: "Formulaone", category: "Logo Design", href: "#" },
  { title: "Hunar Art 2020", category: "Social Media", href: "#" },
  { title: "Advocate Firm", category: "Websites", href: "#" },
  { title: "Csdental", category: "Websites", href: "#" },
  { title: "Synergyrcclub", category: "Social Media", href: "#" },
  { title: "Zhongguo Cai", category: "Logo Design", href: "#" },
  { title: "Meat Wala", category: "Social Media", href: "#" },
  { title: "CarOffers", category: "Websites", href: "#" },
  { title: "The Court Twin Towers", category: "Websites", href: "#" },
];

const categoryGradients: Record<string, string[]> = {
  Websites: [
    "from-[#1FB6A6] to-[#189E92]",
    "from-[#2CC5B5] to-[#1B1F4B]",
    "from-[#2CC5B5] to-[#1B1F4B]",
    "from-[#2CC5B5] to-[#252A5A]",
  ],
  "Logo Design": [
    "from-[#1B1F4B] to-[#2CC5B5]",
    "from-[#1FB6A6] to-[#189E92]",
    "from-[#2CC5B5] to-[#1B1F4B]",
  ],
  "Social Media": [
    "from-orange-500 to-red-600",
    "from-amber-500 to-orange-600",
    "from-[#1FB6A6] to-[#189E92]",
    "from-red-400 to-orange-500",
  ],
};

function getGradient(title: string, category: string) {
  const pool = categoryGradients[category] ?? categoryGradients.Websites;
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash);
  }
  return pool[Math.abs(hash) % pool.length];
}

export default function PortfolioContent() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Our Creative Portfolio"
              subtitle="Browse through our latest projects spanning web design, logo creation, and social media campaigns."
            />
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-gradient-to-r from-[#1FB6A6] to-[#189E92] text-white shadow-lg shadow-[#1FB6A6]/25"
                      : "border border-gray-200 bg-white text-gray-600 hover:border-gray-900 hover:text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-white dark:hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimateIn>

          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => {
                const gradient = getGradient(
                  project.title,
                  project.category
                );
                return (
                  <motion.div
                    key={project.title}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <PortfolioCard
                      title={project.title}
                      category={project.category}
                      image=""
                      href={project.href}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-gray-500 dark:text-gray-400">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
