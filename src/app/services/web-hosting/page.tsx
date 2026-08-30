"use client";

import Link from "next/link";
import { ChevronRight, Server, Globe, Shield, Wifi, HardDrive, Headphones, ArrowRight, CheckCircle } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const features = [
  {
    icon: Globe,
    title: "Shared Hosting",
    description: "Affordable, reliable hosting perfect for small websites and blogs with managed server maintenance.",
  },
  {
    icon: Server,
    title: "VPS Hosting",
    description: "Virtual private servers offering dedicated resources and greater control for growing websites.",
  },
  {
    icon: HardDrive,
    title: "Dedicated Servers",
    description: "Maximum performance and security with your own dedicated hardware for mission-critical applications.",
  },
  {
    icon: Shield,
    title: "SSL Certificates",
    description: "Industry-standard encryption to protect your visitors' data and boost your search engine rankings.",
  },
  {
    icon: Wifi,
    title: "Domain Registration",
    description: "Secure your perfect domain name with easy management and competitive renewal rates.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock expert support to resolve any hosting issues quickly and minimize downtime.",
  },
];

const process = [
  { step: "01", title: "Consultation", description: "We assess your website needs, traffic expectations, and budget to recommend the ideal hosting solution." },
  { step: "02", title: "Setup", description: "Server provisioning, environment configuration, and security hardening by our infrastructure team." },
  { step: "03", title: "Migration", description: "Seamless transfer of your website data, emails, and databases with zero downtime." },
  { step: "04", title: "Configuration", description: "CDN setup, caching optimization, backup scheduling, and performance tuning for peak performance." },
  { step: "05", title: "Support", description: "Ongoing monitoring, security updates, and responsive support to keep your site running smoothly." },
];

const relatedServices = [
  { title: "Web Design & Development", href: "/services/web-development", description: "Build a website worth hosting." },
  { title: "Search Engine Optimization", href: "/services/seo", description: "Fast hosting improves rankings." },
  { title: "E-commerce Web Development", href: "/services/ecommerce", description: "Host your store with confidence." },
];

export default function WebHostingPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Web Hosting</span>
        </nav>
      </div>

      <section className="relative overflow-hidden bg-[#1B1F4B] py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2CC5B5]/15 via-transparent to-[#1FB6A6]/10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-[#1FB6A6]">
                <Server className="h-4 w-4" />
                Web Hosting
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Web Hosting
              </h1>
              <p className="mt-6 text-lg text-gray-300 md:text-xl">
                Reliable, secure hosting for your website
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
                <h2 className="font-display text-3xl font-bold text-gray-900">Hosting You Can Count On</h2>
                <p className="mt-4 text-gray-600">
                  Your website deserves hosting that's fast, secure, and always online. Our managed hosting solutions take the complexity out of server management so you can focus on what matters — your business.
                </p>
                <p className="mt-4 text-gray-600">
                  From shared hosting for small sites to dedicated servers for high-traffic applications, we provide scalable solutions backed by expert support and a 99.9% uptime guarantee.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="rounded-2xl bg-muted/50 p-8">
                <Shield className="mb-4 h-10 w-10 text-primary" />
                <h3 className="font-display text-xl font-semibold text-gray-900">Enterprise-Grade Security</h3>
                <p className="mt-2 text-gray-600">
                  Every hosting plan includes advanced security measures — firewalls, malware scanning, DDoS protection, and automatic backups — so your website stays safe around the clock.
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
              subtitle="Everything you need for reliable web hosting."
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
              subtitle="From consultation to ongoing support, we handle everything."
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
              subtitle="The benefits of our managed hosting service."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "99.9% Uptime", description: "We guarantee your website stays online with our redundant infrastructure." },
              { title: "Blazing Fast", description: "SSD storage, CDN, and server-level caching for lightning-fast load times." },
              { title: "Free Migration", description: "We handle the entire migration process at no additional cost." },
              { title: "Daily Backups", description: "Automatic daily backups with one-click restore for peace of mind." },
              { title: "Scalable Resources", description: "Upgrade your plan instantly as your traffic and needs grow." },
              { title: "Expert Support", description: "Knowledgeable technicians available 24/7 via chat, email, or phone." },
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
              subtitle="Complete your web infrastructure with our other services."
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
