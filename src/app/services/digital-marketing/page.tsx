"use client";

import Link from "next/link";
import { ChevronRight, Share2, Target, PenTool, Mail, BarChart3, Megaphone, ArrowRight, CheckCircle } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const features = [
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Strategic campaigns across all major platforms to build community, engage audiences, and drive brand awareness.",
  },
  {
    icon: Target,
    title: "PPC Advertising",
    description: "Targeted pay-per-click campaigns on Google, Facebook, and Instagram that maximize ROI and minimize wasted spend.",
  },
  {
    icon: PenTool,
    title: "Content Marketing",
    description: "Compelling content strategies that attract, educate, and convert your target audience into loyal customers.",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "Automated email sequences and newsletters that nurture leads and keep your audience engaged.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Comprehensive performance tracking and actionable insights to continuously improve your marketing efforts.",
  },
  {
    icon: Megaphone,
    title: "Brand Strategy",
    description: "Strategic brand positioning and messaging that differentiates you in the marketplace.",
  },
];

const process = [
  { step: "01", title: "Research", description: "We analyze your market, competitors, and audience to identify opportunities and build data-backed strategies." },
  { step: "02", title: "Strategy", description: "Developing a customized marketing plan with clear goals, channels, and KPIs aligned to your business objectives." },
  { step: "03", title: "Execution", description: "Launching and managing campaigns across chosen channels with creative assets that capture attention." },
  { step: "04", title: "Optimization", description: "Continuous A/B testing, audience refinement, and budget allocation to maximize performance." },
  { step: "05", title: "Reporting", description: "Clear, actionable reports that show what's working, what's not, and what we're doing next." },
];

const relatedServices = [
  { title: "Search Engine Optimization", href: "/services/seo", description: "Complement your paid strategy with organic growth." },
  { title: "Web Design & Development", href: "/services/web-development", description: "Ensure your website converts marketing traffic." },
  { title: "Graphic Designing", href: "/services/graphic-design", description: "Stunning creative assets for your campaigns." },
];

export default function DigitalMarketingPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Digital Marketing</span>
        </nav>
      </div>

      <section className="relative overflow-hidden bg-[#1B1F4B] py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2CC5B5]/15 via-transparent to-[#1FB6A6]/10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-[#1FB6A6]">
                <Share2 className="h-4 w-4" />
                Digital Marketing
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Digital Marketing
              </h1>
              <p className="mt-6 text-lg text-gray-300 md:text-xl">
                Strategic digital marketing that drives results
              </p>
            </div>
          </AnimateIn>
        </div>
      </section>

      <section className="bg-[#F0F9F8] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimateIn>
              <div>
                <h2 className="font-display text-3xl font-bold text-gray-900">Marketing That Moves the Needle</h2>
                <p className="mt-4 text-gray-600">
                  We don't believe in vanity metrics. Our digital marketing strategies are designed to drive real business outcomes — whether that's leads, sales, signups, or brand awareness that translates to revenue.
                </p>
                <p className="mt-4 text-gray-600">
                  Our team combines creative storytelling with data-driven decision making to create campaigns that resonate with your audience and deliver measurable results.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="rounded-2xl bg-muted/50 p-8">
                <Target className="mb-4 h-10 w-10 text-primary" />
                <h3 className="font-display text-xl font-semibold text-gray-900">Results-Driven Approach</h3>
                <p className="mt-2 text-gray-600">
                  Every campaign we run is tied to a specific business objective. We track what matters, optimize what works, and cut what doesn't — ensuring your marketing budget works as hard as you do.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F5F7] py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Features & Capabilities"
              subtitle="Full-spectrum digital marketing services."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <AnimateIn key={feature.title} delay={index * 0.05}>
                <div className="rounded-2xl bg-background p-6 shadow-sm transition-shadow hover:shadow-md">
                  <feature.icon className="mb-4 h-8 w-8 text-primary" />
                  <h3 className="font-display text-lg font-semibold text-gray-900">{feature.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Our Process"
              subtitle="A strategic framework for marketing success."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((step, index) => (
              <AnimateIn key={step.step} delay={index * 0.1}>
                <div className="relative text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                    {step.step}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-gray-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{step.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Why Choose Us"
              subtitle="The benefits of our digital marketing partnership."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Data-Driven Decisions", description: "Every strategy is backed by data, not guesswork or assumptions." },
              { title: "Transparent Reporting", description: "Clear dashboards and regular reports so you always know your ROI." },
              { title: "Dedicated Team", description: "A committed team of specialists working on your account, not rotating freelancers." },
              { title: "Agile Campaigns", description: "We adapt quickly to what's working and pivot away from what isn't." },
              { title: "Full Funnel Coverage", description: "From awareness to conversion to retention, we cover every stage." },
              { title: "No Lock-In Contracts", description: "We earn your business every month through results, not contracts." },
            ].map((benefit, index) => (
              <AnimateIn key={benefit.title} delay={index * 0.05}>
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{benefit.title}</h3>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Related Services"
              subtitle="Complement your marketing with our other services."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {relatedServices.map((service, index) => (
              <AnimateIn key={service.title} delay={index * 0.1}>
                <Link href={service.href} className="group block rounded-2xl border bg-background p-6 transition-shadow hover:shadow-md">
                  <h3 className="font-display text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{service.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Start Your Project?"
        description="Let's discuss how we can help bring your vision to life. Get in touch with our team today."
        primaryButton={{ text: "Get A Quote", href: "/get-a-quote" }}
        secondaryButton={{ text: "Contact Us", href: "/contact" }}
      />
    </div>
  );
}
