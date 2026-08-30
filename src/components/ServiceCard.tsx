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
      className={`group relative block rounded-2xl border border-gray-200 bg-[#F0F9F8] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#1FB6A6]/30 hover:shadow-xl ${className}`}
    >
      <span className="mb-4 inline-block text-sm font-semibold text-[#1FB6A6]">
        {number}
      </span>

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1FB6A6]/10 text-[#1FB6A6] transition-colors group-hover:bg-[#1FB6A6] group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="mb-2 text-xl font-semibold text-[#1B1F4B]">
        {title}
      </h3>

      <p className="mb-6 text-gray-600 leading-relaxed">
        {description}
      </p>

      <span className="inline-flex items-center gap-1 text-sm font-medium text-[#1FB6A6] transition-colors group-hover:text-[#189E92]">
        Learn More
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
