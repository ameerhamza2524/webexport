import type { Metadata } from "next";
import {
  Clock,
  RefreshCw,
  Headphones,
  Heart,
} from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";
import StatsCounter from "@/components/StatsCounter";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about WebExperts - a premium Pakistani IT & Digital Agency providing world-class web development, design, and marketing solutions.",
};

const values = [
  {
    icon: Clock,
    title: "Timely Solutions",
    description:
      "We deliver projects on schedule without compromising quality, ensuring your business never misses a deadline.",
  },
  {
    icon: RefreshCw,
    title: "Flexible Service Offering",
    description:
      "Our adaptable approach means we tailor solutions to fit your unique business needs and budget.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Round-the-clock assistance to keep your digital products running smoothly at all times.",
  },
  {
    icon: Heart,
    title: "Client Satisfaction",
    description:
      "Your success is our priority. We build lasting relationships through exceptional results and service.",
  },
];

const team = [
  {
    name: "Ali Ahmed",
    role: "CEO",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    name: "Sara Khan",
    role: "Design Lead",
    gradient: "from-blue-600 to-cyan-600",
  },
  {
    name: "Ahmad Raza",
    role: "Dev Lead",
    gradient: "from-cyan-500 to-blue-600",
  },
  {
    name: "Fatima Noor",
    role: "Marketing Lead",
    gradient: "from-blue-400 to-blue-600",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0c1222] pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-indigo-600/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateIn>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              About{" "}
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                WebExperts
              </span>
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Learn about our journey and mission
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimateIn direction="left">
              <SectionHeading
                title="Our Story"
                subtitle="The journey of building Pakistan's leading digital agency"
                centered={false}
              />
              <div className="mt-8 space-y-5 text-gray-600 leading-relaxed">
                <p>
                  WebExperts was founded with a clear vision: to provide
                  world-class digital solutions from Pakistan to the global
                  market. What started as a small team of passionate developers
                  and designers has grown into a full-service IT and digital
                  agency trusted by clients across the world.
                </p>
                <p>
                  As a premium Pakistani IT &amp; Digital Agency, we specialize
                  in web development, graphic design, e-commerce solutions,
                  mobile app development, digital marketing, SEO, and web
                  hosting. Our mission is to bridge the gap between innovative
                  technology and business growth.
                </p>
                <p>
                  Over the years, we have helped hundreds of businesses
                  establish their digital presence, scale their operations, and
                  achieve measurable results. Our commitment to quality,
                  transparency, and client satisfaction has earned us a
                  reputation as one of the most reliable digital partners in the
                  region.
                </p>
              </div>
            </AnimateIn>

            <AnimateIn direction="right">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
                        <span className="text-3xl font-bold text-white">W</span>
                      </div>
                      <p className="text-sm text-gray-500 font-medium">
                        WebExperts Team
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl opacity-20 blur-sm" />
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-500 rounded-2xl opacity-20 blur-sm" />
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <SectionHeading
              title="Mission & Vision"
              subtitle="The principles that guide everything we do"
            />
          </AnimateIn>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <AnimateIn direction="left">
              <div className="relative p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-white">M</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To empower businesses with innovative digital solutions that
                  drive growth and success.
                </p>
              </div>
            </AnimateIn>

            <AnimateIn direction="right">
              <div className="relative p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-white">V</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To be the leading digital agency in Pakistan, recognized
                  globally for excellence.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Key Values */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <SectionHeading
              title="Our Key Values"
              subtitle="The core principles that define our work culture"
            />
          </AnimateIn>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimateIn key={value.title} delay={index * 0.1}>
                <div className="group p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 hover:border-blue-100 transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <SectionHeading
              title="Meet Our Team"
              subtitle="The talented people behind WebExperts"
            />
          </AnimateIn>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <AnimateIn key={member.name} delay={index * 0.1}>
                <div className="group text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                  <div
                    className={`w-28 h-28 mx-auto rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300`}
                  >
                    <span className="text-3xl font-bold text-white">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-600">
                    {member.role}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 sm:py-28 bg-[#0c1222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            <StatsCounter end={14} suffix="+" label="Countries" />
            <StatsCounter end={99} suffix="+" label="Happy Customers" />
            <StatsCounter end={10} suffix="+" label="Years Experience" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateIn>
            <CTASection
              title="Ready to Work With Us?"
              description="Let's build something extraordinary together. Get in touch with our team today."
              primaryButton={{ text: "Get A Quote", href: "/get-a-quote" }}
              secondaryButton={{ text: "Contact Us", href: "/contact" }}
            />
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
