'use client';

import Link from 'next/link';
import { Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900">Paw</span>
              <span className="text-xl font-bold text-primary-600">Memorials</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-primary-600 transition-colors font-medium">
              Home
            </Link>
            <Link href="/memorials" className="text-gray-600 hover:text-primary-600 transition-colors font-medium">
              Memorials
            </Link>
            <Link href="/create" className="btn-primary text-sm">
              Create Memorial
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100 animate-fade-in">
            <div className="flex flex-col gap-3">
              <Link href="/" className="text-gray-600 hover:text-primary-600 py-2 font-medium" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/memorials" className="text-gray-600 hover:text-primary-600 py-2 font-medium" onClick={() => setMobileMenuOpen(false)}>
                Memorials
              </Link>
              <Link href="/create" className="btn-primary text-center text-sm" onClick={() => setMobileMenuOpen(false)}>
                Create Memorial
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
