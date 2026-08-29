import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Palette,
  PenTool,
  Globe,
  ShoppingCart,
  Share2,
  Smartphone,
  Search,
  Server,
  Lightbulb,
  Layers,
  Code,
  Sigma,
  Headphones,
  Heart,
} from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import StatsCounter from "@/components/StatsCounter";
import ProcessStep from "@/components/ProcessStep";
import PortfolioCard from "@/components/PortfolioCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTASection from "@/components/CTASection";

const clients = [
  { name: "Iconic Pro PC Gear", logo: "/images/clients/iconic-pro.svg" },
  { name: "Bhatti Associates", logo: "/images/clients/bhatti.svg" },
  { name: "Intersona International Sourcing", logo: "/images/clients/intersona.svg" },
  { name: "Happy Movers", logo: "/images/clients/happy-movers.svg" },
  { name: "Park View City Islamabad", logo: "/images/clients/park-view.svg" },
];

const services = [
  {
    number: "01",
    icon: Palette,
    title: "Graphic Designing",
    description:
      "Creative visual solutions that communicate your brand message effectively and leave a lasting impression.",
    href: "/services/graphic-designing",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Logo Designing",
    description:
      "Custom logo designs that capture your brand identity and set you apart from the competition.",
    href: "/services/logo-designing",
  },
  {
    number: "03",
    icon: Globe,
    title: "Web Design & Development",
    description:
      "Modern, responsive websites built with cutting-edge technologies to drive engagement and conversions.",
    href: "/services/web-design-development",
  },
  {
    number: "04",
    icon: ShoppingCart,
    title: "E-commerce Web Development",
    description:
      "Full-featured online stores with seamless checkout experiences and inventory management.",
    href: "/services/ecommerce-development",
  },
  {
    number: "05",
    icon: Share2,
    title: "Social Media Marketing",
    description:
      "Strategic social media campaigns that build communities and generate measurable results.",
    href: "/services/social-media-marketing",
  },
  {
    number: "06",
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    href: "/services/mobile-app-development",
  },
  {
    number: "07",
    icon: Search,
    title: "Search Engine Optimization",
    description:
      "Data-driven SEO strategies that improve your visibility and drive organic traffic to your site.",
    href: "/services/seo",
  },
  {
    number: "08",
    icon: Server,
    title: "Web Hosting",
    description:
      "Reliable, secure, and fast hosting solutions to keep your website running around the clock.",
    href: "/services/web-hosting",
  },
];

const processSteps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Discovery",
    description:
      "We dive deep into understanding your business goals, target audience, and market landscape to lay a strong foundation.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Unique Ideas",
    description:
      "Our creative team crafts innovative concepts tailored to your brand, ensuring a distinct identity in the market.",
  },
  {
    number: "03",
    icon: Code,
    title: "Professional Developers",
    description:
      "Skilled developers bring designs to life with clean, scalable code using the latest technologies and best practices.",
  },
  {
    number: "04",
    icon: Sigma,
    title: "Design & Development",
    description:
      "A seamless collaboration between design and development teams to deliver pixel-perfect, high-performance solutions.",
  },
  {
    number: "05",
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our dedicated support team is always available to assist you, ensuring your digital assets run smoothly.",
  },
  {
    number: "06",
    icon: Heart,
    title: "Friendly Environment",
    description:
      "We believe in building lasting relationships through transparent communication and a collaborative approach.",
  },
];

const portfolioItems = [
  { title: "Delta", category: "Websites", image: "", href: "/portfolio" },
  { title: "CMWORKS", category: "Logo Design", image: "", href: "/portfolio" },
  {
    title: "Upscale Whipz",
    category: "Social Media",
    image: "",
    href: "/portfolio",
  },
  {
    title: "Iconic Pro PC Gear",
    category: "Websites",
    image: "",
    href: "/portfolio",
  },
  {
    title: "Bhatti Associates",
    category: "Logo Design",
    image: "",
    href: "/portfolio",
  },
  {
    title: "Netrotechsol",
    category: "Websites",
    image: "",
    href: "/portfolio",
  },
];

const testimonials = [
  {
    name: "Ramzan Dashing Baba",
    content:
      "WebExperts delivered an outstanding website that exceeded our expectations. Their attention to detail and professionalism is unmatched.",
  },
  {
    name: "Osama Ansari",
    content:
      "The team at WebExperts truly understands digital marketing. Our online presence has grown significantly since working with them.",
  },
  {
    name: "Hayder Abbas Jatt",
    content:
      "Exceptional e-commerce development service. They built us a fast, user-friendly store that boosted our online sales.",
  },
  {
    name: "Arslan Ashraf",
    content:
      "From logo design to full branding, WebExperts handled everything with creativity and precision. Highly recommended!",
  },
  {
    name: "Adeel Mateen",
    content:
      "Their SEO expertise helped us rank on the first page of Google. The results speak for themselves. Great team to work with!",
  },
  {
    name: "Arsalan Ahmed",
    content:
      "WebExperts provided reliable hosting and excellent support. Our website has been running smoothly without any downtime.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] dark:opacity-[0.05]" />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Content */}
            <div>
              <AnimateIn direction="up">
                <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                  Premium Digital Agency
                </span>
              </AnimateIn>

              <AnimateIn delay={0.1} direction="up">
                <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
                  We Build Digital Experiences That{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Grow Your Business
                  </span>
                </h1>
              </AnimateIn>

              <AnimateIn delay={0.2} direction="up">
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  From stunning web development and creative design to powerful
                  digital marketing strategies — we deliver end-to-end solutions
                  that help your brand stand out in the digital world.
                </p>
              </AnimateIn>

              <AnimateIn delay={0.3} direction="up">
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/get-a-quote"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-xl"
                  >
                    Get A Quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-gray-200 px-8 py-3.5 text-sm font-semibold text-gray-700 transition-all hover:border-blue-600 hover:text-blue-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                  >
                    Explore Our Services
                  </Link>
                </div>
              </AnimateIn>
            </div>

            {/* Right Visual */}
            <AnimateIn direction="right" delay={0.2}>
              <div className="relative hidden lg:block">
                <div className="relative h-[480px] w-full">
                  {/* Decorative gradient cards */}
                  <div className="absolute left-0 top-10 h-64 w-56 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-2xl shadow-blue-500/20 transition-transform duration-500 hover:scale-105" />
                  <div className="absolute left-40 top-0 h-56 w-56 rounded-3xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-2xl shadow-indigo-500/20 transition-transform duration-500 hover:scale-105" />
                  <div className="absolute bottom-10 left-16 h-56 w-56 rounded-3xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-2xl shadow-sky-500/20 transition-transform duration-500 hover:scale-105" />
                  <div className="absolute bottom-20 right-0 h-48 w-48 rounded-3xl bg-gradient-to-br from-blue-400 to-cyan-500 shadow-2xl shadow-blue-400/20 transition-transform duration-500 hover:scale-105" />
                  {/* Floating accent shapes */}
                  <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400 opacity-60" />
                  <div className="absolute bottom-32 right-20 h-3 w-3 rounded-full bg-green-400 opacity-60" />
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="border-y border-gray-100 bg-white py-16 dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <p className="mb-10 text-center text-sm font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
              Trusted By Leading Brands
            </p>
          </AnimateIn>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map((client, index) => (
              <AnimateIn key={client.name} delay={index * 0.1}>
                <div className="flex items-center justify-center rounded-xl border border-gray-100 bg-white px-6 py-5 transition-all hover:border-blue-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-800">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="h-12 w-auto opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-24 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left: Text */}
            <div>
              <AnimateIn direction="left">
                <SectionHeading
                  title="Who We Are"
                  subtitle=""
                  centered={false}
                />
              </AnimateIn>

              <AnimateIn delay={0.1} direction="left">
                <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  WebExperts is a premium digital agency based in Pakistan,
                  delivering world-class IT solutions to clients across the
                  globe. With over a decade of experience, we specialize in
                  crafting digital experiences that are both visually stunning
                  and performance-driven.
                </p>
              </AnimateIn>

              <AnimateIn delay={0.2} direction="left">
                <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                  Our team of designers, developers, and strategists work
                  collaboratively to transform your vision into reality — on
                  time, within budget, and beyond expectations.
                </p>
              </AnimateIn>

              <AnimateIn delay={0.3} direction="left">
                <div className="mt-8 space-y-4">
                  {[
                    "Timely Solutions",
                    "Flexible Service Offering",
                    "24/7 Support",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 flex-shrink-0 text-blue-600 dark:text-blue-400" />
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </AnimateIn>

              <AnimateIn delay={0.4} direction="left">
                <Link
                  href="/about"
                  className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </AnimateIn>
            </div>

            {/* Right: Visual */}
            <AnimateIn direction="right" delay={0.2}>
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 shadow-2xl shadow-blue-500/20" />
                <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-900">
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    10+
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Years of Excellence
                  </p>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-24 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <SectionHeading
              title="Our Services"
              subtitle="Comprehensive digital solutions designed to elevate your brand and accelerate your business growth."
            />
          </AnimateIn>

          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <AnimateIn
                key={service.title}
                delay={index * 0.08}
                direction="up"
              >
                <ServiceCard
                  number={service.number}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  href={service.href}
                  className="h-full"
                />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
            <StatsCounter end={14} label="Countries Worldwide" suffix="+" />
            <StatsCounter end={99} label="Happy Customers" suffix="+" />
            <StatsCounter end={10} label="Years Experience" suffix="+" />
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-24 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-16 lg:grid-cols-2">
            <div>
              <AnimateIn direction="left">
                <SectionHeading
                  title="Why Choose Us"
                  subtitle="Our proven process ensures every project is delivered with excellence, from initial discovery to final launch."
                  centered={false}
                />
              </AnimateIn>
            </div>

            <div>
              {processSteps.map((step, index) => (
                <AnimateIn key={step.title} delay={index * 0.1} direction="right">
                  <ProcessStep
                    number={step.number}
                    icon={step.icon}
                    title={step.title}
                    description={step.description}
                    isLast={index === processSteps.length - 1}
                  />
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="bg-gray-50 py-24 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <SectionHeading
              title="Our Latest Work"
              subtitle="A showcase of our recent projects across various industries and platforms."
            />
          </AnimateIn>

          <div className="mt-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.map((item, index) => (
              <AnimateIn
                key={item.title}
                delay={index * 0.1}
                direction="up"
              >
                <PortfolioCard
                  title={item.title}
                  category={item.category}
                  image={item.image}
                  href={item.href}
                  className="h-full"
                />
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={0.4}>
            <div className="mt-12 text-center">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border-2 border-gray-200 px-8 py-3.5 text-sm font-semibold text-gray-700 transition-all hover:border-blue-600 hover:text-blue-600 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
              >
                View All Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-24 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <SectionHeading
              title="What Our Clients Say"
              subtitle="Don't just take our word for it — hear from some of our satisfied clients."
            />
          </AnimateIn>

          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <AnimateIn
                key={testimonial.name}
                delay={index * 0.1}
                direction="up"
              >
                <TestimonialCard
                  name={testimonial.name}
                  content={testimonial.content}
                  className="h-full"
                />
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-24 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <CTASection
              title="Let's Build Your Website!"
              description="Ready to take your business to the next level? Let's discuss your project and create something extraordinary together. Our team is here to bring your vision to life."
              primaryButton={{
                text: "Request A Quote",
                href: "/get-a-quote",
              }}
              secondaryButton={{
                text: "Contact Us",
                href: "/contact",
              }}
            />
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
