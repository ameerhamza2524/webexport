import { Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  role?: string;
  content: string;
  className?: string;
}

export default function TestimonialCard({
  name,
  role,
  content,
  className = "",
}: TestimonialCardProps) {
  return (
    <div
      className={`relative rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-gray-900 ${className}`}
    >
      <Quote className="mb-4 h-8 w-8 text-blue-500 opacity-50 dark:text-blue-400" />

      <p className="mb-6 text-gray-700 leading-relaxed dark:text-gray-300">
        &ldquo;{content}&rdquo;
      </p>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-semibold text-white">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">{name}</p>
          {role && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>
          )}
        </div>
      </div>
    </div>
  );
}
