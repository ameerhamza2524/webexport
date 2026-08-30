"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import AnimateIn from "@/components/AnimateIn";
import SectionHeading from "@/components/SectionHeading";

const serviceOptions = [
  "Graphic Designing",
  "Logo Designing",
  "Web Design & Development",
  "E-commerce Web Development",
  "Social Media Marketing",
  "Mobile App Development",
  "Search Engine Optimization",
  "Web Hosting",
];

const budgetOptions = [
  "Under $500",
  "$500 - $1,000",
  "$1,000 - $5,000",
  "$5,000+",
];

interface Step1 {
  name: string;
  email: string;
  phone: string;
  company: string;
}

interface Step2 {
  service: string;
  budget: string;
  details: string;
}

interface Errors {
  [key: string]: string;
}

export default function GetAQuotePage() {
  const [step, setStep] = useState(1);
  const [step1, setStep1] = useState<Step1>({ name: "", email: "", phone: "", company: "" });
  const [step2, setStep2] = useState<Step2>({ service: "", budget: "", details: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validateStep1(): Errors {
    const errs: Errors = {};
    if (!step1.name.trim()) errs.name = "Name is required";
    if (!step1.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(step1.email)) {
      errs.email = "Invalid email address";
    }
    if (!step1.phone.trim()) {
      errs.phone = "Phone is required";
    } else if (!/^[\d\s+\-()]{7,}$/.test(step1.phone)) {
      errs.phone = "Invalid phone number";
    }
    return errs;
  }

  function validateStep2(): Errors {
    const errs: Errors = {};
    if (!step2.service) errs.service = "Please select a service";
    if (!step2.budget) errs.budget = "Please select a budget range";
    if (!step2.details.trim()) errs.details = "Project details are required";
    return errs;
  }

  function handleNext(e: FormEvent) {
    e.preventDefault();
    const errs = validateStep1();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setStep(2);
      setErrors({});
    }
  }

  function handleBack() {
    setStep(1);
    setErrors({});
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateStep2();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  }

  function handleStep1Change(e: React.ChangeEvent<HTMLInputElement>) {
    setStep1({ ...step1, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  }

  function handleStep2Change(e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) {
    setStep2({ ...step2, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading
              title="Request A Free Quote"
              subtitle="Tell us about your project and we'll get back to you with a detailed quote."
            />
          </div>
        </section>
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <AnimateIn>
              <div className="mx-auto max-w-lg rounded-2xl border border-green-200 bg-green-50 p-12 text-center dark:border-green-800 dark:bg-green-950">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                  <Check className="h-10 w-10 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-green-800 dark:text-green-200">
                  Quote Request Received!
                </h3>
                <p className="mt-4 text-green-600 dark:text-green-400">
                  Thank you, {step1.name}! We&apos;ve received your quote request for{" "}
                  <span className="font-semibold">{step2.service}</span>. Our team will review
                  your project details and get back to you within 24 hours with a customized quote.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setStep(1);
                    setStep1({ name: "", email: "", phone: "", company: "" });
                    setStep2({ service: "", budget: "", details: "" });
                  }}
                  className="mt-8 rounded-lg bg-green-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-700"
                >
                  Submit Another Request
                </button>
              </div>
            </AnimateIn>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <SectionHeading
              title="Request A Free Quote"
              subtitle="Tell us about your project and we'll get back to you with a detailed quote."
            />
          </AnimateIn>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimateIn>
            <div className="mx-auto max-w-2xl">
              <div className="mb-10 flex items-center justify-center gap-0">
                <div className="flex items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                      step >= 1
                        ? "bg-gradient-to-r from-[#1FB6A6] to-[#189E92] text-white"
                        : "bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
                    }`}
                  >
                    1
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    Personal Info
                  </span>
                </div>
                <div className="mx-4 h-0.5 w-16 bg-gray-200 dark:bg-gray-700" />
                <div className="flex items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                      step >= 2
                        ? "bg-gradient-to-r from-[#1FB6A6] to-[#189E92] text-white"
                        : "bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
                    }`}
                  >
                    2
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    Project Details
                  </span>
                </div>
              </div>

              {step === 1 && (
                <form onSubmit={handleNext} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={step1.name}
                      onChange={handleStep1Change}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={step1.email}
                      onChange={handleStep1Change}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={step1.phone}
                      onChange={handleStep1Change}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      placeholder="+92-317-298-8586"
                    />
                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="company" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Company Name
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={step1.company}
                      onChange={handleStep1Change}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      placeholder="Your Company (optional)"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#1FB6A6] to-[#189E92] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:from-[#189E92] hover:to-[#1B1F4B] hover:shadow-lg"
                  >
                    Next Step
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="service" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Required Service *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={step2.service}
                      onChange={handleStep2Change}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service}</p>}
                  </div>

                  <div>
                    <label htmlFor="budget" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Budget Range *
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={step2.budget}
                      onChange={handleStep2Change}
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                    >
                      <option value="">Select your budget</option>
                      {budgetOptions.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                    {errors.budget && <p className="mt-1 text-sm text-red-500">{errors.budget}</p>}
                  </div>

                  <div>
                    <label htmlFor="details" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Project Details *
                    </label>
                    <textarea
                      id="details"
                      name="details"
                      rows={5}
                      value={step2.details}
                      onChange={handleStep2Change}
                      className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 transition-colors focus:border-[#1FB6A6] focus:outline-none focus:ring-2 focus:ring-[#1FB6A6]/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                      placeholder="Describe your project, goals, timeline, and any specific requirements..."
                    />
                    {errors.details && <p className="mt-1 text-sm text-red-500">{errors.details}</p>}
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#1FB6A6] to-[#189E92] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:from-[#189E92] hover:to-[#1B1F4B] hover:shadow-lg"
                    >
                      Submit Request
                      <Check className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
