import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1B1F4B] pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1FB6A6]/20 via-transparent to-[#1B1F4B]/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1FB6A6]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Privacy{" "}
            <span className="bg-gradient-to-r from-[#2CC5B5] to-[#252A5A] bg-clip-text text-transparent">
              Policy
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Your privacy matters to us. Learn how we collect and protect your data.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 sm:py-28 bg-[#F0F9F8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Information We Collect */}
            <div>
              <SectionHeading
                title="Information We Collect"
                subtitle="Data we gather"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  We collect information you provide directly, such as your name,
                  email address, phone number, and company details when you
                  contact us, fill out a form, or engage our services.
                </p>
                <p>
                  We also automatically collect certain information when you visit
                  our website, including your IP address, browser type, operating
                  system, referral URLs, and pages visited. This data is used to
                  analyze trends and improve our services.
                </p>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div>
              <SectionHeading
                title="How We Use Your Information"
                subtitle="Purpose of data collection"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>We use the information we collect to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Process transactions and send related information</li>
                  <li>Send technical notices, updates, and support messages</li>
                  <li>Respond to your comments, questions, and requests</li>
                  <li>Monitor and analyze trends, usage, and activities</li>
                  <li>Detect, investigate, and prevent fraudulent transactions</li>
                </ul>
              </div>
            </div>

            {/* Data Security */}
            <div>
              <SectionHeading
                title="Data Security"
                subtitle="How we protect your data"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  We implement industry-standard security measures to protect your
                  personal information. This includes encryption, secure socket
                  layer (SSL) technology, and regular security assessments.
                </p>
                <p>
                  While we strive to use commercially acceptable means to protect
                  your data, no method of transmission over the Internet or
                  electronic storage is 100% secure, and we cannot guarantee
                  absolute security.
                </p>
              </div>
            </div>

            {/* Third-Party Services */}
            <div>
              <SectionHeading
                title="Third-Party Services"
                subtitle="External service providers"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  We may employ third-party companies and individuals to facilitate
                  our services, provide services on our behalf, or perform
                  service-related tasks. These third parties have access to your
                  personal information only to perform these tasks on our behalf
                  and are obligated not to disclose or use it for any other
                  purpose.
                </p>
                <p>
                  We may also share your information when required by law, to
                  protect our rights, or in connection with a merger, acquisition,
                  or sale of assets.
                </p>
              </div>
            </div>

            {/* Cookies */}
            <div>
              <SectionHeading
                title="Cookies"
                subtitle="Tracking technologies"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Our website uses cookies and similar tracking technologies to
                  enhance your experience. Cookies are small data files stored on
                  your device that help us understand how you use our site.
                </p>
                <p>
                  You can instruct your browser to refuse all cookies or to
                  indicate when a cookie is being sent. However, if you do not
                  accept cookies, some portions of our service may not function
                  properly.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div>
              <SectionHeading
                title="Contact Us"
                subtitle="Questions about this policy"
                centered={false}
              />
              <div className="mt-6 text-gray-600 leading-relaxed">
                <p>
                  If you have any questions about this Privacy Policy, please
                  contact us at{" "}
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
