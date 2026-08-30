import Link from "next/link";

interface Button {
  text: string;
  href: string;
}

interface CTASectionProps {
  title: string;
  description: string;
  primaryButton: Button;
  secondaryButton: Button;
  className?: string;
}

export default function CTASection({
  title,
  description,
  primaryButton,
  secondaryButton,
  className = "",
}: CTASectionProps) {
  return (
    <section
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1B1F4B] via-[#252A5A] to-[#1B1F4B] px-8 py-20 text-center sm:px-16 ${className}`}
    >
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      <div className="relative">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
          {description}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={primaryButton.href}
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-gray-900 shadow-lg transition-all hover:bg-gray-100 hover:shadow-xl"
          >
            {primaryButton.text}
          </Link>
          <Link
            href={secondaryButton.href}
            className="inline-flex items-center justify-center rounded-full border-2 border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/60 hover:bg-white/10"
          >
            {secondaryButton.text}
          </Link>
        </div>
      </div>
    </section>
  );
}
