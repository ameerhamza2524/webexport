"use client";

import Link from "next/link";
import { ChevronRight, Palette, Lightbulb, PaletteIcon as DesignIcon, RefreshCw, CheckCircle, ArrowRight, Brush, Image, FileText, Package, Layout, Megaphone } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";

const features = [
  {
    icon: Brush,
    title: "Brand Identity Design",
    description: "Comprehensive brand identity systems including color palettes, typography, and visual guidelines that ensure consistency across all touchpoints.",
  },
  {
    icon: FileText,
    title: "Marketing Materials",
    description: "Eye-catching brochures, flyers, posters, and banners that effectively communicate your marketing messages and drive engagement.",
  },
  {
    icon: Image,
    title: "Social Media Graphics",
    description: "Scroll-stopping social media visuals optimized for each platform to maximize engagement and brand visibility.",
  },
  {
    icon: Layout,
    title: "Print Design",
    description: "Professional print collateral from business cards to large-format displays that leave a lasting impression.",
  },
  {
    icon: Megaphone,
    title: "UI/UX Design",
    description: "User-centered interface designs that create intuitive, enjoyable experiences for your digital products.",
  },
  {
    icon: Package,
    title: "Packaging Design",
    description: "Creative packaging solutions that stand out on shelves and reinforce your brand identity at the point of sale.",
  },
];

const process = [
  { step: "01", title: "Discovery", description: "We dive deep into understanding your brand, target audience, goals, and competitive landscape to inform our design approach." },
  { step: "02", title: "Concept Development", description: "Our designers explore multiple creative directions, developing mood boards and initial concepts that align with your vision." },
  { step: "03", title: "Design Creation", description: "Selected concepts are refined into polished designs with meticulous attention to detail, color, and typography." },
  { step: "04", title: "Revisions", description: "We collaborate with you through iterative refinements to ensure the final designs exceed your expectations." },
  { step: "05", title: "Final Delivery", description: "You receive print-ready and digital files in all required formats, complete with brand guidelines for future use." },
];

const relatedServices = [
  { title: "Logo Designing", href: "/services/graphic-design", description: "Create a unique visual identity for your brand." },
  { title: "Web Design & Development", href: "/services/web-development", description: "Build a stunning online presence." },
  { title: "Digital Marketing", href: "/services/digital-marketing", description: "Promote your brand across digital channels." },
];

export default function GraphicDesignPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900">Graphic Designing</span>
        </nav>
      </div>

      <section className="relative overflow-hidden bg-[#1B1F4B] py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2CC5B5]/15 via-transparent to-[#1FB6A6]/10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-[#1FB6A6]">
                <Palette className="h-4 w-4" />
                Graphic Design
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Graphic Designing
              </h1>
              <p className="mt-6 text-lg text-gray-300 md:text-xl">
                Transform your brand with stunning visual designs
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
                <h2 className="font-display text-3xl font-bold text-gray-900">What We Offer</h2>
                <p className="mt-4 text-gray-600">
                  Our graphic design services cover every visual aspect of your brand. From foundational identity systems to campaign-specific collateral, we create designs that captivate audiences and drive results.
                </p>
                <p className="mt-4 text-gray-600">
                  Every design we create is rooted in strategy. We don't just make things look pretty — we craft visual solutions that solve real business problems and communicate your unique value proposition.
                </p>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <div className="rounded-2xl bg-muted/50 p-8">
                <Lightbulb className="mb-4 h-10 w-10 text-primary" />
                <h3 className="font-display text-xl font-semibold text-gray-900">Our Design Philosophy</h3>
                <p className="mt-2 text-gray-600">
                  Great design is invisible — it just works. We combine aesthetic excellence with strategic thinking to create visuals that resonate with your audience and achieve your business objectives.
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
              subtitle="Everything you need to elevate your brand's visual presence."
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
              subtitle="A proven workflow that delivers exceptional results every time."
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
              subtitle="The benefits of working with our design team."
              className="text-center"
            />
          </AnimateIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Award-Winning Designs", description: "Our work has been recognized by industry leaders for creativity and excellence." },
              { title: "Strategic Approach", description: "Every design decision is backed by research and aligned with your business goals." },
              { title: "Fast Turnaround", description: "Efficient processes that deliver quality designs on schedule." },
              { title: "Unlimited Revisions", description: "We keep refining until you're completely satisfied with the result." },
              { title: "Full Ownership", description: "You receive complete rights and source files for all deliverables." },
              { title: "Ongoing Support", description: "We're here for future design needs as your brand evolves." },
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
              subtitle="Explore our other services that complement graphic design."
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
