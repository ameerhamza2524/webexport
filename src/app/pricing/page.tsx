import type { Metadata } from "next";
import {
  Check,
  HelpCircle,
  ArrowRight,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent and flexible pricing for web development, design, and digital marketing services. Choose the plan that fits your business.",
};

const tiers = [
  {
    name: "Starter",
    tagline: "For small businesses",
    icon: Target,
    features: [
      "Basic Website (Up to 5 pages)",
      "Responsive Design",
      "Contact Form",
      "Basic SEO",
      "1 Month Support",
    ],
    buttonText: "Contact Us for Quote",
    popular: false,
  },
  {
    name: "Professional",
    tagline: "For growing businesses",
    icon: Zap,
    features: [
      "Custom Website (Up to 15 pages)",
      "E-commerce Ready",
      "Advanced SEO",
      "CMS Integration",
      "Social Media Setup",
      "3 Months Support",
    ],
    buttonText: "Get A Quote",
    popular: true,
  },
  {
    name: "Enterprise",
    tagline: "For large businesses",
    icon: Sparkles,
    features: [
      "Full Custom Solution",
      "Unlimited Pages",
      "Advanced Features",
      "Priority Support",
      "Dedicated Manager",
      "12 Months Support",
    ],
    buttonText: "Contact Us",
    popular: false,
  },
];

const reasons = [
  {
    title: "Unique Requirements",
    description:
      "Every project is different. We tailor our solutions to match your specific business goals, audience, and technical needs.",
  },
  {
    title: "Scalable Solutions",
    description:
      "Our pricing scales with your business. Start small and expand as your needs grow without paying for features you don't use yet.",
  },
  {
    title: "Quality Assurance",
    description:
      "We never compromise on quality. Custom pricing ensures we allocate the right resources to deliver exceptional results every time.",
  },
  {
    title: "No Hidden Costs",
    description:
      "What we quote is what you pay. Transparent pricing with no surprise fees or hidden charges throughout the project.",
  },
];

const faqs = [
  {
    question: "How do I know which plan is right for me?",
    answer:
      "Start by considering your business size and goals. The Starter plan is perfect for small businesses needing a basic online presence, Professional suits growing businesses needing more features, and Enterprise is for large-scale custom solutions. If you're unsure, contact us for a free consultation.",
  },
  {
    question: "Can I upgrade my plan later?",
    answer:
      "Absolutely. You can start with any plan and upgrade as your business grows. We'll seamlessly integrate additional features into your existing project without starting from scratch.",
  },
  {
    question: "What's included in the support period?",
    answer:
      "Support includes bug fixes, content updates, security monitoring, and technical assistance. The duration varies by plan — 1 month for Starter, 3 months for Professional, and 12 months for Enterprise.",
  },
  {
    question: "Do you offer payment plans?",
    answer:
      "Yes, we offer flexible payment structures. Typically we split payments into milestones — 50% upfront and 50% upon completion. For larger Enterprise projects, we can arrange custom payment schedules.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "Timelines vary based on scope. Starter projects typically take 2-3 weeks, Professional projects 4-6 weeks, and Enterprise projects 8-12 weeks. We'll provide a detailed timeline during our initial consultation.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Transparent Pricing for Every Budget"
              subtitle="We believe in honest, upfront pricing. Choose the plan that fits your needs, or contact us for a custom solution tailored to your business."
            />
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {tiers.map((tier, index) => (
              <AnimateIn key={tier.name} delay={index * 0.1}>
                <div
                  className={`relative flex flex-col rounded-3xl border p-8 transition-shadow duration-300 ${
                    tier.popular
                      ? "border-[#1FB6A6]/50 bg-gradient-to-b from-[#F4F5F7] to-white shadow-xl shadow-[#1FB6A6]/10 dark:from-[#1FB6A6]/30 dark:to-gray-900"
                      : "border-gray-200 bg-white shadow-lg hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-block rounded-full bg-gradient-to-r from-[#1FB6A6] to-[#189E92] px-4 py-1.5 text-xs font-semibold text-white shadow-lg">
                        POPULAR
                      </span>
                    </div>
                  )}

                  <div className="mb-6">
                    <div
                      className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                        tier.popular
                          ? "bg-[#F4F5F7] text-[#1FB6A6] dark:bg-[#1FB6A6]/50 dark:text-[#1FB6A6]"
                          : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                      }`}
                    >
                      <tier.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="mb-8">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      Custom
                    </span>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      Tailored to your project scope
                    </p>
                  </div>

                  <ul className="mb-8 flex-1 space-y-4">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className={`mt-0.5 h-5 w-5 flex-shrink-0 ${
                            tier.popular
                              ? "text-[#1FB6A6] dark:text-[#1FB6A6]"
                              : "text-green-500"
                          }`}
                        />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="/contact"
                    className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                      tier.popular
                        ? "bg-gradient-to-r from-[#1FB6A6] to-[#189E92] text-white shadow-lg shadow-[#1FB6A6]/25 hover:shadow-xl hover:shadow-[#1FB6A6]/30"
                        : "border-2 border-gray-200 text-gray-900 hover:border-gray-900 hover:bg-gray-900 hover:text-white dark:border-gray-700 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-gray-900"
                    }`}
                  >
                    {tier.buttonText}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 md:py-24 dark:bg-gray-900/50">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Why Custom Pricing?"
              subtitle="We don't believe in one-size-fits-all packages because your business isn't like anyone else's."
            />
          </AnimateIn>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => (
              <AnimateIn key={reason.title} delay={index * 0.1}>
                <div className="rounded-2xl border border-gray-200 bg-white p-6 transition-shadow duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                    {reason.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {reason.description}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4">
          <AnimateIn>
            <SectionHeading
              title="Frequently Asked Questions"
              subtitle="Got questions? We've got answers. If you don't find what you're looking for, feel free to reach out."
            />
          </AnimateIn>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <AnimateIn key={faq.question} delay={index * 0.05}>
                <details className="group rounded-2xl border border-gray-200 bg-white transition-shadow duration-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 p-6 font-semibold text-gray-900 dark:text-white">
                    <span>{faq.question}</span>
                    <HelpCircle className="h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-300 group-open:rotate-12" />
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <CTASection
              title="Ready to Get Started?"
              description="Let's discuss your project and find the perfect plan for your business. Get a free, no-obligation quote today."
              primaryButton={{ text: "Get A Free Quote", href: "/contact" }}
              secondaryButton={{ text: "View Our Work", href: "/portfolio" }}
            />
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
