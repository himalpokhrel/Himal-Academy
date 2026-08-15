'use client';

import Link from 'next/link';
import { Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F7FAF8] to-white px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 Illustration */}
        <div className="relative mb-8">
          <h1 className="text-[180px] md:text-[240px] font-bold text-gray-100 leading-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-gradient-to-br from-[#006B2D] to-[#004D20] rounded-full flex items-center justify-center animate-pulse">
              <Search className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>

        {/* Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Sorry, we couldn't find the page you're looking for. The page might have been moved, 
          deleted, or the URL might be incorrect.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/" 
            className="inline-flex items-center justify-center gap-2 bg-[#006B2D] hover:bg-[#004D20] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
          >
            <Home className="w-5 h-5" />
            Go to Homepage
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#006B2D] border-2 border-[#006B2D] font-semibold px-6 py-3 rounded-lg transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-4">You might be looking for:</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a 
              href="/about" 
              className="text-sm text-[#006B2D] hover:text-[#004D20] font-medium transition-colors"
            >
              About Us
            </a>
            <span className="text-gray-300">•</span>
            <a 
              href="/academics" 
              className="text-sm text-[#006B2D] hover:text-[#004D20] font-medium transition-colors"
            >
              Academics
            </a>
            <span className="text-gray-300">•</span>
            <a 
              href="/admissions" 
              className="text-sm text-[#006B2D] hover:text-[#004D20] font-medium transition-colors"
            >
              Admissions
            </a>
            <span className="text-gray-300">•</span>
            <a 
              href="/contact" 
              className="text-sm text-[#006B2D] hover:text-[#004D20] font-medium transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
