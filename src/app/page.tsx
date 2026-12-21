import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MemorialCard from '@/components/MemorialCard';
import { getFeaturedPets, getAllPets, getSpeciesEmoji } from '@/lib/data';
import { Heart, PawPrint, Users, Image, ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const featuredPets = getFeaturedPets();
  const recentPets = getAllPets().slice(0, 6);

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-warm-50 via-primary-50 to-warm-100">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 text-8xl animate-float">🐾</div>
          <div className="absolute top-40 right-20 text-6xl animate-float" style={{ animationDelay: '1s' }}>🐾</div>
          <div className="absolute bottom-20 left-1/3 text-7xl animate-float" style={{ animationDelay: '2s' }}>🐾</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-primary-700 font-medium mb-6 shadow-sm">
              <Sparkles className="w-4 h-4" />
              Honoring the love of our animal companions
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Every Pet Deserves to be{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">
                Remembered
              </span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Create a beautiful memorial page to honor your beloved pet. Share their story, 
              celebrate their life, and keep their memory alive forever.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/create" className="btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2">
                <Heart className="w-5 h-5" />
                Create a Memorial
              </Link>
              <Link href="/memorials" className="btn-secondary text-lg px-8 py-3 flex items-center justify-center gap-2">
                <PawPrint className="w-5 h-5" />
                Browse Memorials
              </Link>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <PawPrint className="w-6 h-6 text-primary-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">10,000+</p>
              <p className="text-sm text-gray-500">Memorials Created</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-pink-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">50,000+</p>
              <p className="text-sm text-gray-500">Condolences Shared</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">25,000+</p>
              <p className="text-sm text-gray-500">Families Supported</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Image className="w-6 h-6 text-amber-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">100,000+</p>
              <p className="text-sm text-gray-500">Photos Preserved</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Memorials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Memorials</h2>
              <p className="text-gray-500 mt-2">Beloved pets who touched our hearts</p>
            </div>
            <Link href="/memorials" className="hidden md:flex items-center gap-1 text-primary-600 hover:text-primary-700 font-medium">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPets.map((pet) => (
              <MemorialCard key={pet.id} pet={pet} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link href="/memorials" className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center gap-1">
              View All Memorials <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-b from-white to-warm-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="text-gray-500 mt-2">Create a lasting tribute in just a few simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📝</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Share Their Story</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Tell us about your beloved pet — their name, breed, personality, and the special moments you shared together.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📸</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Add Photos</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Upload your favorite photos to create a beautiful visual gallery that captures their spirit and personality.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌟</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Share & Remember</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Share the memorial with friends and family. Let others leave condolences and celebrate your pet&apos;s life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Memorials */}
      <section className="py-16 bg-warm-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Recent Memorials</h2>
              <p className="text-gray-500 mt-2">Recently created tributes</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPets.map((pet) => (
              <MemorialCard key={pet.id} pet={pet} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Honor Your Beloved Companion
          </h2>
          <p className="mt-4 text-primary-100 text-lg max-w-2xl mx-auto">
            Creating a memorial is free and takes just a few minutes. Give your pet the tribute they deserve.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create" className="bg-white text-primary-700 hover:bg-primary-50 font-semibold py-3 px-8 rounded-lg transition-colors shadow-lg">
              Create Free Memorial
            </Link>
            <Link href="/about" className="border-2 border-white/30 hover:border-white/60 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Pet Loss Resources */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Pet Loss Support Resources</h2>
          <p className="text-gray-500 text-center mb-10 max-w-2xl mx-auto">
            Losing a pet is never easy. Here are some resources that can help during this difficult time.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card p-6">
              <span className="text-3xl mb-3 block">📞</span>
              <h3 className="font-semibold text-gray-900 mb-2">Pet Loss Hotline</h3>
              <p className="text-gray-500 text-sm">
                Talk to trained volunteers who understand your grief. Available 7 days a week.
              </p>
              <p className="text-primary-600 font-medium mt-3 text-sm">1-800-PET-LOVE</p>
            </div>
            <div className="card p-6">
              <span className="text-3xl mb-3 block">💬</span>
              <h3 className="font-semibold text-gray-900 mb-2">Support Groups</h3>
              <p className="text-gray-500 text-sm">
                Connect with others who understand the unique bond between humans and their pets.
              </p>
              <p className="text-primary-600 font-medium mt-3 text-sm">Join our community →</p>
            </div>
            <div className="card p-6">
              <span className="text-3xl mb-3 block">📚</span>
              <h3 className="font-semibold text-gray-900 mb-2">Grief Resources</h3>
              <p className="text-gray-500 text-sm">
                Articles, books, and guides to help you navigate the grieving process.
              </p>
              <p className="text-primary-600 font-medium mt-3 text-sm">Read articles →</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
