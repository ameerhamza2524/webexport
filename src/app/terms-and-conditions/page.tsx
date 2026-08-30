import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1B1F4B] pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1FB6A6]/20 via-transparent to-[#1B1F4B]/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1FB6A6]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Terms &{" "}
            <span className="bg-gradient-to-r from-[#2CC5B5] to-[#252A5A] bg-clip-text text-transparent">
              Conditions
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Please read these terms carefully before using our services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 sm:py-28 bg-[#F0F9F8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Introduction */}
            <div>
              <SectionHeading
                title="Introduction"
                subtitle="Welcome to WebExperts"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  These Terms &amp; Conditions govern the use of WebExperts
                  services. By accessing or using our services, you agree to be
                  bound by these terms. If you do not agree with any part of
                  these terms, please do not use our services.
                </p>
                <p>
                  WebExperts reserves the right to update or modify these terms
                  at any time without prior notice. Continued use of our
                  services following any changes constitutes acceptance of the
                  new terms.
                </p>
              </div>
            </div>

            {/* Services */}
            <div>
              <SectionHeading
                title="Services"
                subtitle="What we offer"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  WebExperts provides a comprehensive range of digital services
                  including but not limited to web development, graphic design,
                  e-commerce solutions, mobile app development, digital
                  marketing, SEO, and web hosting.
                </p>
                <p>
                  All services are provided on an &quot;as is&quot; and &quot;as
                  available&quot; basis. We reserve the right to modify,
                  suspend, or discontinue any service at our discretion without
                  prior notice.
                </p>
                <p>
                  Project timelines, deliverables, and specifications will be
                  outlined in individual project agreements or statements of
                  work agreed upon by both parties.
                </p>
              </div>
            </div>

            {/* Intellectual Property */}
            <div>
              <SectionHeading
                title="Intellectual Property"
                subtitle="Ownership of work"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Upon full payment, the client receives ownership rights to the
                  final deliverables as specified in the project agreement.
                  WebExperts retains the right to showcase completed work in
                  portfolios and marketing materials unless otherwise agreed.
                </p>
                <p>
                  All pre-existing intellectual property, tools, frameworks, and
                  code libraries used in the development process remain the
                  property of WebExperts or their respective owners.
                </p>
                <p>
                  Clients may not resell, redistribute, or sublicense any
                  portion of the deliverables without prior written consent from
                  WebExperts.
                </p>
              </div>
            </div>

            {/* Payment Terms */}
            <div>
              <SectionHeading
                title="Payment Terms"
                subtitle="Payment policies"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Payment terms are specified in each project agreement.
                  Generally, a deposit is required before work begins, with
                  remaining payments due upon milestone completion or project
                  delivery.
                </p>
                <p>
                  Late payments may incur additional fees. WebExperts reserves
                  the right to pause or terminate work if payments are not
                  received within the agreed timeframe.
                </p>
                <p>
                  All quoted prices are exclusive of applicable taxes unless
                  otherwise stated. Clients are responsible for any additional
                  costs incurred due to changes in project scope.
                </p>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div>
              <SectionHeading
                title="Limitation of Liability"
                subtitle="Our responsibilities"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  WebExperts shall not be held liable for any indirect,
                  incidental, special, or consequential damages arising from the
                  use of our services or inability to access our services.
                </p>
                <p>
                  Our total liability for any claim arising out of or relating
                  to our services shall not exceed the total amount paid by the
                  client for the specific service giving rise to the claim.
                </p>
                <p>
                  We are not responsible for any loss of data, revenue, or
                  business opportunities resulting from service interruptions,
                  delays, or errors beyond our reasonable control.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div>
              <SectionHeading
                title="Contact Us"
                subtitle="Questions about these terms"
                centered={false}
              />
              <div className="mt-6 text-gray-600 leading-relaxed">
                <p>
                  If you have any questions about these Terms &amp; Conditions,
                  please contact us at{" "}
                  <a
                    href="mailto:info@webexperts.com.pk"
                    className="text-[#1FB6A6] hover:text-[#189E92] font-medium"
                  >
                    info@webexperts.com.pk
                  </a>{" "}
                  or reach out through our{" "}
                  <a
                    href="/contact"
                    className="text-[#1FB6A6] hover:text-[#189E92] font-medium"
                  >
                    contact page
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
