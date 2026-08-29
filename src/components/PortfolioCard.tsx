"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface PortfolioCardProps {
  title: string;
  category: string;
  image: string;
  href: string;
  className?: string;
}

const gradients = [
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-red-600",
  "from-blue-600 to-cyan-600",
  "from-cyan-500 to-blue-600",
  "from-blue-400 to-indigo-500",
];

function getGradient(title: string) {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash);
  }
  return gradients[Math.abs(hash) % gradients.length];
}

export default function PortfolioCard({
  title,
  category,
  image,
  href,
  className = "",
}: PortfolioCardProps) {
  const gradient = getGradient(title);

  return (
    <Link href={href} className={`group relative block ${className}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-2xl"
      >
        <div
          className={`aspect-[4/3] bg-gradient-to-br ${gradient} transition-transform duration-500 group-hover:scale-105`}
        />

        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition-transform duration-300 group-hover:scale-100 scale-75">
            <ExternalLink className="h-5 w-5" />
          </div>
        </div>

        <div className="absolute left-4 top-4">
          <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-900 backdrop-blur-sm dark:bg-gray-900/90 dark:text-white">
            {category}
          </span>
        </div>
      </motion.div>

      <div className="mt-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
      </div>
    </Link>
  );
}
