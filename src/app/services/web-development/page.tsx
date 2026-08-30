"use client";

import Link from "next/link";
import { ChevronRight, Globe, Code, Layout, ShoppingCart, Server, Database, Smartphone, ArrowRight, CheckCircle } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const features = [
  {
    icon: Layout,
    title: "Custom Web Design",
    description: "Bespoke website designs tailored to your brand identity, ensuring a unique and memorable online presence.",
  },
  {
    icon: Smartphone,
    title: "Responsive Development",
    description: "Fluid, mobile-first designs that look and perform flawlessly across all devices and screen sizes.",
  },
  {
    icon: Database,
    title: "CMS Integration",
    description: "Powerful content management systems that give you full control over your website content without technical knowledge.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Full-featured online stores with secure checkout, inventory management, and order processing capabilities.",
  },
  {
    icon: Code,
    title: "Web Applications",
    description: "Custom web applications built with modern frameworks to streamline your business processes.",
  },
  {
    icon: Server,
    title: "API Development",
    description: "Robust, well-documented APIs that connect your systems and enable seamless data exchange.",
  },
];

const technologies = [
  { name: "React", description: "Component-based UI library for building interactive interfaces" },
  { name: "Next.js", description: "Full-stack React framework with server-side rendering" },
  { name: "Node.js", description: "JavaScript runtime for scalable backend services" },
  { name: "WordPress", description: "World's most popular content management system" },
  { name: "Shopify", description: "Leading e-commerce platform for online stores" },
];

const process = [
  { step: "01", title: "Requirements", description: "We analyze your business needs, target audience, and goals to create a comprehensive project roadmap." },
  { step: "02", title: "Design", description: "Our designers create wireframes and visual mockups that bring your vision to life before any code is written." },
  { step: "03", title: "Development", description: "Our engineers build your website using clean, efficient code and modern best practices." },
  { step: "04", title: "Testing", description: "Rigorous quality assurance across devices, browsers, and performance metrics ensures a flawless launch." },
  { step: "05", title: "Launch", description: "We handle deployment, domain setup, and SSL configuration, then monitor closely post-launch." },
];

const relatedServices = [
  { title: "E-commerce Web Development", href: "/services/ecommerce", description: "Build a powerful online store." },
  { title: "Search Engine Optimization", href: "/services/seo", description: "Drive organic traffic to your site." },
  { title: "Web Hosting", href: "/services/web-hosting", description: "Reliable hosting for your website." },
];

export default function WebDevelopmentPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Web Design & Development</span>
        </nav>
      </div>

      <section className="relative overflow-hidden bg-[#1B1F4B] py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2CC5B5]/15 via-transparent to-[#1FB6A6]/10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-[#1FB6A6]">
                <Globe className="h-4 w-4" />
                Web Development
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Web Design & Development
              </h1>
              <p className="mt-6 text-lg text-gray-300 md:text-xl">
                Modern websites that captivate and convert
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
                <h2 className="font-display text-3xl font-bold text-gray-900">Building Digital Experiences</h2>
                <p className="mt-4 text-gray-600">
                  We craft websites that don't just look beautiful — they perform. Our development team combines cutting-edge technology with thoughtful design to create digital experiences that engage users and drive business results.
                </p>
                <p className="mt-4 text-gray-600">
                  From sleek corporate sites to complex web applications, we deliver solutions that scale with your business. Every project is built with performance, accessibility, and search engine visibility in mind.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="rounded-2xl bg-muted/50 p-8">
                <Code className="mb-4 h-10 w-10 text-primary" />
                <h3 className="font-display text-xl font-semibold text-gray-900">Our Tech Stack</h3>
                <p className="mt-2 text-gray-600">
                  We leverage modern frameworks and tools to build fast, maintainable websites. Our team stays current with industry trends to ensure your website is built with the best technology available.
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
              subtitle="Comprehensive web development solutions for every need."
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
              title="Technologies We Use"
              subtitle="Modern tools and frameworks powering our solutions."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {technologies.map((tech, index) => (
              <AnimateIn key={tech.name} delay={index * 0.05}>
                <div className="rounded-xl border bg-background p-5 text-center transition-shadow hover:shadow-md">
                  <h3 className="font-display text-lg font-semibold text-gray-900">{tech.name}</h3>
                  <p className="mt-1 text-xs text-gray-600">{tech.description}</p>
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
              subtitle="A structured approach to delivering exceptional websites."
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
              subtitle="The benefits of partnering with our web development team."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Performance First", description: "We optimize every element for speed, ensuring sub-second load times." },
              { title: "SEO Built-In", description: "Technical SEO best practices are baked into every project from day one." },
              { title: "Scalable Architecture", description: "Code that grows with your business without requiring a rewrite." },
              { title: "Pixel-Perfect", description: "Every design element is implemented with precision and attention to detail." },
              { title: "Ongoing Support", description: "Post-launch maintenance and support to keep your site running smoothly." },
              { title: "Transparent Process", description: "Regular updates and open communication throughout the project." },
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
              subtitle="Explore our complementary web services."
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
