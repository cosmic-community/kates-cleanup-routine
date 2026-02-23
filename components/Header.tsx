'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-purple-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl sm:text-3xl animate-wiggle">✨</span>
            <span className="text-lg sm:text-xl font-bold gradient-text">
              Kate&apos;s Cleanup
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="px-4 py-2 rounded-xl text-gray-600 hover:text-brand-purple hover:bg-purple-50 font-medium transition-colors"
            >
              🏠 Home
            </Link>
            <Link
              href="/tasks"
              className="px-4 py-2 rounded-xl text-gray-600 hover:text-brand-purple hover:bg-purple-50 font-medium transition-colors"
            >
              🧹 Tasks
            </Link>
            <Link
              href="/rewards"
              className="px-4 py-2 rounded-xl text-gray-600 hover:text-brand-purple hover:bg-purple-50 font-medium transition-colors"
            >
              🏆 Rewards
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-purple-50 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-purple-100 pt-4">
            <div className="flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-gray-600 hover:text-brand-purple hover:bg-purple-50 font-medium transition-colors text-lg"
              >
                🏠 Home
              </Link>
              <Link
                href="/tasks"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-gray-600 hover:text-brand-purple hover:bg-purple-50 font-medium transition-colors text-lg"
              >
                🧹 Tasks
              </Link>
              <Link
                href="/rewards"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-gray-600 hover:text-brand-purple hover:bg-purple-50 font-medium transition-colors text-lg"
              >
                🏆 Rewards
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}