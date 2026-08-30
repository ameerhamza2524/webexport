"use client";

import Link from "next/link";
import { ChevronRight, Search, Globe, FileText, MapPin, PenTool, Link2, BarChart3, ArrowRight, CheckCircle } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const features = [
  {
    icon: Globe,
    title: "Technical SEO",
    description: "Site architecture, crawlability, page speed, and structured data optimization to ensure search engines can find and index your content.",
  },
  {
    icon: FileText,
    title: "On-Page Optimization",
    description: "Meta tags, headings, content structure, and internal linking to maximize the ranking potential of every page.",
  },
  {
    icon: PenTool,
    title: "Off-Page SEO",
    description: "Strategic link building and domain authority development through high-quality backlinks and digital PR.",
  },
  {
    icon: MapPin,
    title: "Local SEO",
    description: "Google Business Profile optimization, local citations, and review management to dominate local search results.",
  },
  {
    icon: Link2,
    title: "Content Strategy",
    description: "Keyword research-driven content planning that targets the terms your customers are actually searching for.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Detailed performance tracking with actionable insights on rankings, traffic, conversions, and ROI.",
  },
];

const process = [
  { step: "01", title: "Audit", description: "Comprehensive technical and content audit to identify strengths, weaknesses, and opportunities." },
  { step: "02", title: "Strategy", description: "Custom SEO roadmap prioritized by impact and effort, aligned with your business goals." },
  { step: "03", title: "Implementation", description: "Executing on-page, technical, and content optimizations according to the strategic plan." },
  { step: "04", title: "Monitoring", description: "Continuous tracking of rankings, traffic, and conversions with real-time alerts." },
  { step: "05", title: "Optimization", description: "Ongoing refinement based on data to continuously improve performance and outpace competitors." },
];

const relatedServices = [
  { title: "Web Design & Development", href: "/services/web-development", description: "Build an SEO-friendly foundation." },
  { title: "Digital Marketing", href: "/services/digital-marketing", description: "Amplify your organic reach with paid strategies." },
  { title: "Web Hosting", href: "/services/web-hosting", description: "Fast, reliable hosting for better rankings." },
];

export default function SEOPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Search Engine Optimization</span>
        </nav>
      </div>

      <section className="relative overflow-hidden bg-[#1B1F4B] py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2CC5B5]/15 via-transparent to-[#1FB6A6]/10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-[#1FB6A6]">
                <Search className="h-4 w-4" />
                SEO
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Search Engine Optimization
              </h1>
              <p className="mt-6 text-lg text-gray-300 md:text-xl">
                Boost your online visibility with data-driven SEO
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
                <h2 className="font-display text-3xl font-bold text-gray-900">Rank Higher, Get More Traffic</h2>
                <p className="mt-4 text-gray-600">
                  SEO isn't just about rankings — it's about getting the right traffic to your website at the right time. Our data-driven approach combines technical expertise with creative content strategies to help you dominate search results.
                </p>
                <p className="mt-4 text-gray-600">
                  We stay ahead of algorithm changes and industry trends to ensure your website maintains and grows its organic visibility over the long term. No black-hat tactics, just sustainable results.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="rounded-2xl bg-muted/50 p-8">
                <Search className="mb-4 h-10 w-10 text-primary" />
                <h3 className="font-display text-xl font-semibold text-gray-900">White-Hat SEO</h3>
                <p className="mt-2 text-gray-600">
                  We use ethical, Google-approved techniques that build long-term authority. Our strategies are designed to withstand algorithm updates and deliver consistent growth.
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
              subtitle="Comprehensive SEO services for maximum visibility."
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
              subtitle="A methodical approach to sustainable SEO growth."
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
              subtitle="The benefits of our SEO partnership."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Proven Track Record", description: "We've helped businesses across industries achieve first-page rankings." },
              { title: "Transparent Reporting", description: "Monthly reports with clear metrics and actionable recommendations." },
              { title: "No Long-Term Lock-In", description: "We earn your business through results, not lengthy contracts." },
              { title: "Full Transparency", description: "We explain everything we do and why, so you're never in the dark." },
              { title: "Algorithm Updates", description: "We adapt strategies quickly when Google updates its ranking factors." },
              { title: "Measurable ROI", description: "We track conversions and revenue, not just rankings and traffic." },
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
              subtitle="Enhance your SEO with our complementary services."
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
