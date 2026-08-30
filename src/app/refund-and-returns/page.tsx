import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Refund & Returns Policy",
};

export default function RefundAndReturnsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1B1F4B] pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1FB6A6]/20 via-transparent to-[#1B1F4B]/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1FB6A6]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Refund &amp; Returns{" "}
            <span className="bg-gradient-to-r from-[#2CC5B5] to-[#252A5A] bg-clip-text text-transparent">
              Policy
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Our policies regarding refunds and returns for digital services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 sm:py-28 bg-[#F0F9F8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Refund Policy for Digital Services */}
            <div>
              <SectionHeading
                title="Refund Policy for Digital Services"
                subtitle="Understanding our refund process"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  As a digital services agency, WebExperts delivers custom
                  solutions including web development, design, and digital
                  marketing. Due to the nature of our work, refunds are handled
                  on a case-by-case basis.
                </p>
                <p>
                  Deposits and advance payments are generally non-refundable once
                  work has commenced, as they cover initial planning, resource
                  allocation, and project setup costs.
                </p>
                <p>
                  For hosting and subscription-based services, refunds may be
                  available within the first 30 days of purchase if the service
                  has not been materially used.
                </p>
              </div>
            </div>

            {/* Conditions for Refunds */}
            <div>
              <SectionHeading
                title="Conditions for Refunds"
                subtitle="When refunds may be issued"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>A refund may be considered under the following circumstances:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>
                    The service was not delivered as described in the project
                    agreement
                  </li>
                  <li>
                    WebExperts was unable to complete the project due to internal
                    reasons
                  </li>
                  <li>
                    A duplicate payment was made in error
                  </li>
                  <li>
                    The project was cancelled before any work had begun
                  </li>
                </ul>
                <p>
                  Refunds will not be issued for changes in project scope
                  requested by the client, partial completion of work already
                  delivered, or failure to provide necessary feedback or materials
                  in a timely manner.
                </p>
              </div>
            </div>

            {/* Process for Requesting a Refund */}
            <div>
              <SectionHeading
                title="Process for Requesting a Refund"
                subtitle="How to request a refund"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>To request a refund, please follow these steps:</p>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>
                    Contact our support team via email at{" "}
                    <a
                      href="mailto:info@webexperts.com.pk"
                      className="text-[#1FB6A6] hover:text-[#189E92] font-medium"
                    >
                      info@webexperts.com.pk
                    </a>
                  </li>
                  <li>
                    Provide your project reference number and a detailed
                    explanation of why you are requesting a refund
                  </li>
                  <li>
                    Our team will review your request within 5 business days
                  </li>
                  <li>
                    If approved, the refund will be processed to your original
                    payment method within 10-15 business days
                  </li>
                </ol>
                <p>
                  We reserve the right to deny refund requests that do not meet
                  the conditions outlined in this policy. All decisions regarding
                  refunds are final.
                </p>
              </div>
            </div>

            {/* Contact for Refund Requests */}
            <div>
              <SectionHeading
                title="Contact Us"
                subtitle="Need help with a refund?"
                centered={false}
              />
              <div className="mt-6 text-gray-600 leading-relaxed">
                <p>
                  If you have any questions about this Refund &amp; Returns
                  Policy or need to initiate a refund request, please contact us
                  at{" "}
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
                  . We are committed to resolving any concerns promptly and
                  professionally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
