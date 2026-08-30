"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <section className="relative min-h-screen bg-[#1B1F4B] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1FB6A6]/20 via-transparent to-[#1B1F4B]/20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1FB6A6]/10 rounded-full blur-3xl" />

      <div className="relative text-center px-4">
        <h1 className="text-8xl font-bold tracking-tight text-white sm:text-9xl">
          <span className="bg-gradient-to-r from-[#2CC5B5] to-[#252A5A] bg-clip-text text-transparent">
            404
          </span>
        </h1>
        <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Page Not Found
        </h2>
        <p className="mt-4 text-lg text-gray-400 max-w-md mx-auto leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/"
            className="rounded-lg bg-gradient-to-r from-[#1FB6A6] to-[#189E92] px-8 py-3.5 text-sm font-semibold text-white transition-all hover:from-[#189E92] hover:to-[#1B1F4B] hover:shadow-lg"
          >
            Go Home
          </Link>
          <button
            onClick={() => router.back()}
            className="rounded-lg border border-gray-600 px-8 py-3.5 text-sm font-semibold text-gray-300 transition-all hover:border-gray-400 hover:text-white"
          >
            Go Back
          </button>
        </div>
      </div>
    </section>
  );
}
