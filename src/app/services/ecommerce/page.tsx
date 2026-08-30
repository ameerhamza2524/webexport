"use client";

import Link from "next/link";
import { ChevronRight, ShoppingCart, CreditCard, Package, BarChart3, TrendingUp, Smartphone, Settings, ArrowRight, CheckCircle } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const features = [
  {
    icon: Settings,
    title: "Custom Store Design",
    description: "Beautifully designed storefronts that reflect your brand and provide an exceptional shopping experience.",
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description: "Seamless integration with major payment gateways including Stripe, PayPal, and local payment methods.",
  },
  {
    icon: Package,
    title: "Inventory Management",
    description: "Real-time inventory tracking, automated stock alerts, and multi-warehouse support.",
  },
  {
    icon: BarChart3,
    title: "Order Processing",
    description: "Streamlined order management from checkout to fulfillment with automated notifications.",
  },
  {
    icon: TrendingUp,
    title: "Analytics Dashboard",
    description: "Comprehensive sales analytics and reporting to make data-driven business decisions.",
  },
  {
    icon: Smartphone,
    title: "Mobile Commerce",
    description: "Fully optimized mobile shopping experiences that convert browsers into buyers.",
  },
];

const technologies = [
  { name: "Shopify", description: "The world's leading e-commerce platform" },
  { name: "WooCommerce", description: "Flexible WordPress e-commerce plugin" },
  { name: "Custom Solutions", description: "Bespoke platforms for unique requirements" },
];

const process = [
  { step: "01", title: "Strategy", description: "We analyze your products, competitors, and audience to define a clear e-commerce strategy." },
  { step: "02", title: "Design", description: "Creating intuitive, conversion-focused designs that make shopping effortless." },
  { step: "03", title: "Development", description: "Building your store with robust functionality, secure payments, and seamless integrations." },
  { step: "04", title: "Testing", description: "Comprehensive testing of checkout flows, payment processing, and user journeys." },
  { step: "05", title: "Launch", description: "Smooth deployment with data migration, SEO setup, and performance optimization." },
];

const relatedServices = [
  { title: "Web Design & Development", href: "/services/web-development", description: "Build your complete online presence." },
  { title: "Search Engine Optimization", href: "/services/seo", description: "Drive more traffic to your store." },
  { title: "Digital Marketing", href: "/services/digital-marketing", description: "Promote your products effectively." },
];

export default function EcommercePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">E-commerce Web Development</span>
        </nav>
      </div>

      <section className="relative overflow-hidden bg-[#1B1F4B] py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2CC5B5]/15 via-transparent to-[#1FB6A6]/10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-[#1FB6A6]">
                <ShoppingCart className="h-4 w-4" />
                E-commerce
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                E-commerce Web Development
              </h1>
              <p className="mt-6 text-lg text-gray-300 md:text-xl">
                Build your online empire with powerful e-commerce solutions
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
                <h2 className="font-display text-3xl font-bold text-gray-900">Your Online Store, Perfected</h2>
                <p className="mt-4 text-gray-600">
                  We build e-commerce experiences that convert. Our solutions combine beautiful design with powerful functionality to create online stores that customers love and trust.
                </p>
                <p className="mt-4 text-gray-600">
                  Whether you're launching a new store or upgrading an existing one, we handle everything from product catalog setup to payment processing to post-purchase workflows.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="rounded-2xl bg-muted/50 p-8">
                <ShoppingCart className="mb-4 h-10 w-10 text-primary" />
                <h3 className="font-display text-xl font-semibold text-gray-900">End-to-End E-commerce</h3>
                <p className="mt-2 text-gray-600">
                  We don't just build stores — we build complete e-commerce ecosystems. From inventory management to analytics, we ensure every aspect of your online business is optimized for success.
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
              subtitle="Everything you need to run a successful online store."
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
              title="Platforms We Work With"
              subtitle="We help you choose and implement the right platform for your business."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {technologies.map((tech, index) => (
              <AnimateIn key={tech.name} delay={index * 0.1}>
                <div className="rounded-xl border bg-background p-6 text-center transition-shadow hover:shadow-md">
                  <h3 className="font-display text-xl font-semibold text-gray-900">{tech.name}</h3>
                  <p className="mt-2 text-sm text-gray-600">{tech.description}</p>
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
              title="Our Process"
              subtitle="From concept to launch, we handle every step."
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

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Why Choose Us"
              subtitle="The benefits of building your store with us."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Conversion Focused", description: "Every design decision is optimized to maximize sales and reduce cart abandonment." },
              { title: "Secure Payments", description: "PCI-compliant payment processing with fraud protection built in." },
              { title: "Scalable Solutions", description: "Architecture that handles growth from first sale to thousands of orders daily." },
              { title: "SEO Optimized", description: "Product pages and structure designed to rank in search engines." },
              { title: "Mobile First", description: "Over 60% of e-commerce traffic is mobile — we optimize for it." },
              { title: "Ongoing Growth", description: "Post-launch optimization and support to continuously improve performance." },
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

      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Related Services"
              subtitle="Complete your e-commerce ecosystem."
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
