import React from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-[120px] font-bold text-neutral-100 leading-none select-none" aria-hidden="true">404</p>
        <div className="-mt-8 relative z-10">
          <h1 className="text-3xl font-bold text-neutral-900 mb-3" style={{ letterSpacing: "-0.03em" }}>Page not found</h1>
          <p className="text-neutral-500 mb-10 text-[15px] leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-2xl text-sm hover:bg-blue-700 transition-all hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2">
              <ArrowLeft size={15} aria-hidden="true" /> Go Home
            </Link>
            <Link href="/search"
              className="inline-flex items-center justify-center gap-2 bg-neutral-100 text-neutral-800 font-semibold px-6 py-3 rounded-2xl text-sm hover:bg-neutral-200 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2">
              <Search size={15} aria-hidden="true" /> Search Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
