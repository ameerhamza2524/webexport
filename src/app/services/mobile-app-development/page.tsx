"use client";

import Link from "next/link";
import { ChevronRight, Smartphone, Apple, Layers, PenTool, Store, Wrench, ArrowRight, CheckCircle } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const features = [
  {
    icon: Apple,
    title: "iOS Development",
    description: "Native iOS apps built with Swift that deliver smooth performance and follow Apple's design guidelines.",
  },
  {
    icon: Smartphone,
    title: "Android Development",
    description: "Feature-rich Android applications optimized for the diverse Android ecosystem and device types.",
  },
  {
    icon: Layers,
    title: "Cross-platform Apps",
    description: "Single codebase solutions with React Native and Flutter that deploy to both iOS and Android simultaneously.",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description: "Intuitive, delightful mobile interfaces designed through user research and iterative prototyping.",
  },
  {
    icon: Store,
    title: "App Store Optimization",
    description: "Strategic ASO to improve your app's visibility and downloads in the App Store and Google Play.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description: "Ongoing updates, bug fixes, and performance monitoring to keep your app running flawlessly.",
  },
];

const technologies = [
  { name: "React Native", description: "Cross-platform with native performance" },
  { name: "Flutter", description: "Google's UI toolkit for beautiful apps" },
  { name: "Swift", description: "Apple's powerful iOS development language" },
  { name: "Kotlin", description: "Modern language for Android development" },
];

const process = [
  { step: "01", title: "Planning", description: "We define your app's core features, user journeys, and technical architecture." },
  { step: "02", title: "Design", description: "Creating wireframes and high-fidelity prototypes that bring your app concept to life." },
  { step: "03", title: "Development", description: "Building your app with clean code, thorough testing, and regular progress demos." },
  { step: "04", title: "Testing", description: "Comprehensive QA across devices, screen sizes, and operating system versions." },
  { step: "05", title: "Deployment", description: "We handle app store submissions, approvals, and post-launch monitoring." },
];

const relatedServices = [
  { title: "Web Design & Development", href: "/services/web-development", description: "Build your web presence alongside your app." },
  { title: "Digital Marketing", href: "/services/digital-marketing", description: "Promote your app to the right audience." },
  { title: "Search Engine Optimization", href: "/services/seo", description: "Drive organic discovery to your app." },
];

export default function MobileAppDevelopmentPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Mobile App Development</span>
        </nav>
      </div>

      <section className="relative overflow-hidden bg-[#1B1F4B] py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2CC5B5]/15 via-transparent to-[#1FB6A6]/10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-[#1FB6A6]">
                <Smartphone className="h-4 w-4" />
                Mobile Apps
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Mobile App Development
              </h1>
              <p className="mt-6 text-lg text-gray-300 md:text-xl">
                Native and cross-platform mobile applications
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
                <h2 className="font-display text-3xl font-bold text-gray-900">Apps That Users Love</h2>
                <p className="mt-4 text-gray-600">
                  We design and develop mobile applications that people genuinely enjoy using. Our approach combines intuitive UX, stunning visuals, and robust engineering to create apps that stand out in crowded app stores.
                </p>
                <p className="mt-4 text-gray-600">
                  From consumer-facing apps to enterprise solutions, we have the expertise to bring your mobile vision to life. We guide you through every step, from initial concept to app store launch and beyond.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="rounded-2xl bg-muted/50 p-8">
                <Smartphone className="mb-4 h-10 w-10 text-primary" />
                <h3 className="font-display text-xl font-semibold text-gray-900">Native or Cross-Platform?</h3>
                <p className="mt-2 text-gray-600">
                  We help you choose the right approach based on your budget, timeline, and performance requirements. Both paths lead to exceptional mobile experiences.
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
              subtitle="Everything your mobile app needs to succeed."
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
              subtitle="Modern mobile development frameworks and tools."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map((tech, index) => (
              <AnimateIn key={tech.name} delay={index * 0.1}>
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
              subtitle="From concept to app store, we guide you every step."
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
              subtitle="The advantages of building your app with our team."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "User-Centric Design", description: "We design for the people who will actually use your app, not just stakeholders." },
              { title: "Agile Development", description: "Regular sprints and demos so you see progress and provide feedback continuously." },
              { title: "Quality Assurance", description: "Rigorous testing ensures your app is bug-free before launch day." },
              { title: "App Store Success", description: "We optimize listings and design assets for maximum conversion rates." },
              { title: "Long-Term Partnership", description: "We don't disappear after launch — we're here for updates and growth." },
              { title: "Transparent Pricing", description: "Clear estimates with no hidden costs or surprise charges." },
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
              subtitle="Extend your mobile strategy with our other services."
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
