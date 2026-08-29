import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

interface ServiceCardProps {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  className?: string;
}

export default function ServiceCard({
  number,
  icon: Icon,
  title,
  description,
  href,
  className = "",
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={`group relative block rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900 ${className}`}
    >
      <span className="mb-4 inline-block text-sm font-semibold text-blue-500 dark:text-blue-400">
        {number}
      </span>

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-900/30 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
        {title}
      </h3>

      <p className="mb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
        {description}
      </p>

      <span className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition-colors group-hover:text-blue-700 dark:text-blue-400 dark:group-hover:text-blue-300">
        Learn More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
