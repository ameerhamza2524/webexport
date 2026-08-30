"use client";

import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";

const services = [
  "Graphic Designing",
  "Logo Designing",
  "Web Design & Development",
  "E-commerce Web Development",
  "Social Media Marketing",
  "Mobile App Development",
  "Search Engine Optimization",
  "Web Hosting",
];

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+92-317-298-8586", href: "tel:+923172988586" },
  { icon: Phone, label: "Phone 2", value: "+92-331-217-6504", href: "tel:+923312176504" },
  { icon: Mail, label: "Email", value: "info@webexperts.com.pk", href: "mailto:info@webexperts.com.pk" },
  { icon: MapPin, label: "Address", value: "Islamabad, Pakistan", href: null },
  { icon: Clock, label: "Business Hours", value: "Mon-Sat 9AM-6PM", href: null },
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Invalid email address";
    }
    if (!form.phone.trim()) {
      errs.phone = "Phone is required";
    } else if (!/^[\d\s+\-()]{7,}$/.test(form.phone)) {
      errs.phone = "Invalid phone number";
    }
    if (!form.service) errs.service = "Please select a service";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof FormErrors]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Get In Touch"
              subtitle="Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
            />
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimateIn direction="left">
              {submitted ? (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-12 text-center dark:border-green-800 dark:bg-green-950">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                    <Send className="h-8 w-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800 dark:text-green-200">
                    Message Sent!
                  </h3>
                  <p className="mt-3 text-green-600 dark:text-green-400">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", phone: "", service: "", message: "" });
                    }}
                    className="mt-6 rounded-lg bg-green-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-700"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                        placeholder="+92-317-298-8586"
                      />
                      {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      placeholder="Tell us about your project..."
                    />
                    {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#1FB6A6] to-[#189E92] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:from-[#189E92] hover:to-[#189E92] hover:shadow-lg"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </AnimateIn>

            <AnimateIn direction="right">
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-[#1FB6A6]/30 hover:shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:hover:border-[#1FB6A6]/40"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F4F5F7] dark:bg-[#1FB6A6]/30">
                      <item.icon className="h-5 w-5 text-[#1FB6A6] dark:text-[#1FB6A6]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="mt-0.5 block text-gray-900 transition-colors hover:text-[#1FB6A6] dark:text-white dark:hover:text-[#1FB6A6]">
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-gray-900 dark:text-white">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
              <div className="h-80 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#1FB6A6]/20 via-[#189E92]/20 to-[#1FB6A6]/20 dark:from-[#1FB6A6]/10 dark:via-[#189E92]/10 dark:to-[#1FB6A6]/10">
              <div className="flex h-full items-center justify-center">
                <p className="text-lg font-medium text-gray-400 dark:text-gray-600">
                  Interactive Map Coming Soon
                </p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      <section className="border-t border-gray-200 py-12 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <div className="text-center">
              <p className="mb-4 text-sm font-medium text-gray-500 dark:text-gray-400">Follow Us</p>
              <div className="flex items-center justify-center gap-4">
                {[
                  { name: "Facebook", href: "https://facebook.com/webexperts" },
                  { name: "Instagram", href: "https://instagram.com/webexperts" },
                  { name: "LinkedIn", href: "https://linkedin.com/company/webexperts" },
                  { name: "Behance", href: "https://behance.net/webexperts" },
                  { name: "Pinterest", href: "https://pinterest.com/webexperts" },
                ].map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:border-[#1FB6A6] hover:text-[#1FB6A6] dark:border-gray-700 dark:text-gray-400 dark:hover:border-[#1FB6A6] dark:hover:text-[#1FB6A6]"
                  >
                    {platform.name}
                  </a>
                ))}
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
