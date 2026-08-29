interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 ${centered ? "text-center" : "text-left"} ${className}`}
    >
      <div
        className={`mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-blue-400 ${
          centered ? "mx-auto" : ""
        }`}
      />
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-gray-500 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
