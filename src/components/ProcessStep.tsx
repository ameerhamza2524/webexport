import { type LucideIcon } from "lucide-react";

interface ProcessStepProps {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  isLast?: boolean;
  className?: string;
}

export default function ProcessStep({
  number,
  icon: Icon,
  title,
  description,
  isLast = false,
  className = "",
}: ProcessStepProps) {
  return (
    <div className={`relative flex gap-6 ${className}`}>
      <div className="flex flex-col items-center">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white shadow-lg">
          {number}
        </div>
        {!isLast && (
          <div className="mt-2 h-full w-px bg-gradient-to-b from-blue-500/50 to-transparent" />
        )}
      </div>

      <div className={`pb-12 ${isLast ? "pb-0" : ""}`}>
        <div className="mb-2 flex items-center gap-3">
          <Icon className="h-5 w-5 text-blue-500 dark:text-blue-400" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
        </div>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
