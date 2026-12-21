import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Heart, DollarSign, Gift, Users, Star, Zap, Shield } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Header />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-warm-50 to-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">About PawMemorials</h1>
            <p className="text-gray-500 mt-4 text-lg leading-relaxed max-w-2xl mx-auto">
              We believe every pet deserves to be remembered. Our mission is to provide a beautiful, 
              accessible space where families can honor the unconditional love of their animal companions.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Losing a pet is one of life&apos;s most painful experiences. The bond between humans and their 
                  animal companions is profound and unique. PawMemorials was created to give pet owners a 
                  dedicated space to celebrate, remember, and share the joy their pets brought into their lives.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  We provide free memorial pages that are beautiful, easy to create, and built to last. 
                  Every pet&apos;s story deserves to be told, and every family deserves a place to grieve and heal.
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary-50 to-warm-50 rounded-2xl p-8 text-center">
                <span className="text-6xl block mb-4">🐾</span>
                <blockquote className="text-gray-700 italic text-lg leading-relaxed">
                  &quot;The life of a pet may be short, but the love they give lasts forever.&quot;
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-warm-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">What We Offer</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Free Memorials</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Create beautiful memorial pages at no cost. Every pet deserves to be remembered, regardless of budget.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-pink-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Community Support</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Connect with others who understand pet loss. Share condolences and find comfort in community.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Permanent Tribute</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Your memorial is preserved forever. A lasting tribute that can be shared with family and friends.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing / Monetization */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Plans & Pricing</h2>
            <p className="text-gray-500 text-center mb-10 max-w-2xl mx-auto">
              Our basic memorial is always free. Premium options help us keep the platform running while offering enhanced features.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Free Plan */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">Basic</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">Free</p>
                <p className="text-sm text-gray-400 mt-1">Forever free</p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Memorial page
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Up to 5 photos
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Condolence messages
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Shareable link
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="w-4 h-4" /> <span className="text-gray-400">No custom themes</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="w-4 h-4" /> <span className="text-gray-400">No video tributes</span>
                  </li>
                </ul>
                <Link href="/create" className="mt-6 w-full btn-secondary text-center block">
                  Get Started
                </Link>
              </div>

              {/* Premium Plan */}
              <div className="bg-gradient-to-b from-primary-50 to-white rounded-2xl border-2 border-primary-200 p-6 shadow-md relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                  Most Popular
                </div>
                <h3 className="text-lg font-bold text-gray-900">Premium</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">$9.99</p>
                <p className="text-sm text-gray-400 mt-1">one-time payment</p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Everything in Basic
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Unlimited photos
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Video tributes
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Custom themes
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Priority placement
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Ad-free experience
                  </li>
                </ul>
                <Link href="/create" className="mt-6 w-full btn-primary text-center block">
                  Upgrade Now
                </Link>
              </div>

              {/* Legacy Plan */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900">Legacy</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">$29.99</p>
                <p className="text-sm text-gray-400 mt-1">one-time payment</p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Everything in Premium
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Multiple pets on one page
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Custom domain
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Printed memorial card
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> QR code for gravestone
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500" /> Lifetime guarantee
                  </li>
                </ul>
                <Link href="/create" className="mt-6 w-full btn-secondary text-center block">
                  Go Legacy
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Revenue Streams */}
        <section className="py-16 bg-warm-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">More Ways to Honor</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-5 text-center shadow-sm border border-gray-100">
                <span className="text-3xl block mb-3">🕯️</span>
                <h3 className="font-semibold text-gray-900 text-sm">Virtual Candles</h3>
                <p className="text-xs text-gray-500 mt-1">$2 — Light a lasting candle</p>
              </div>
              <div className="bg-white rounded-xl p-5 text-center shadow-sm border border-gray-100">
                <span className="text-3xl block mb-3">🌳</span>
                <h3 className="font-semibold text-gray-900 text-sm">Plant a Tree</h3>
                <p className="text-xs text-gray-500 mt-1">$15 — A living memorial</p>
              </div>
              <div className="bg-white rounded-xl p-5 text-center shadow-sm border border-gray-100">
                <span className="text-3xl block mb-3">🖼️</span>
                <h3 className="font-semibold text-gray-900 text-sm">Custom Portraits</h3>
                <p className="text-xs text-gray-500 mt-1">$29+ — Artist commissions</p>
              </div>
              <div className="bg-white rounded-xl p-5 text-center shadow-sm border border-gray-100">
                <span className="text-3xl block mb-3">💝</span>
                <h3 className="font-semibold text-gray-900 text-sm">Memorial Gifts</h3>
                <p className="text-xs text-gray-500 mt-1">Curated gift shop</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold">Ready to Honor Your Pet?</h2>
            <p className="mt-4 text-primary-100">
              Creating a memorial is free and takes just minutes. Start preserving those precious memories today.
            </p>
            <Link href="/create" className="mt-8 inline-block bg-white text-primary-700 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors shadow-lg">
              Create Free Memorial
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
}
