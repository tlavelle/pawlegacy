'use client';

import { useState } from 'react';
import { Calendar, Eye, Share2, Heart, MapPin, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Pet, getSpeciesEmoji } from '@/lib/data';
import { format } from 'date-fns';
import CondolenceSection from './CondolenceSection';

interface MemorialDetailProps {
  pet: Pet;
}

export default function MemorialDetail({ pet }: MemorialDetailProps) {
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [liked, setLiked] = useState(false);

  const birthYear = pet.birthDate ? new Date(pet.birthDate).getFullYear() : null;
  const deathYear = pet.deathDate ? new Date(pet.deathDate).getFullYear() : null;
  const age = birthYear && deathYear ? deathYear - birthYear : null;

  return (
    <main className="flex-1">
      {/* Back button */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Link href="/memorials" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Memorials
          </Link>
        </div>
      </div>

      {/* Hero Photo */}
      <div className="bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Photo Gallery */}
            <div>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={pet.galleryPhotos[selectedPhoto] || pet.photoUrl}
                  alt={pet.name}
                  className="w-full h-80 md:h-96 object-cover"
                />
              </div>
              {pet.galleryPhotos.length > 1 && (
                <div className="flex gap-2 mt-3">
                  {pet.galleryPhotos.map((photo, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedPhoto(idx)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedPhoto === idx ? 'border-primary-400 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pet Info */}
            <div className="text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{getSpeciesEmoji(pet.species)}</span>
                <span className="text-sm text-gray-300 capitalize">{pet.breed}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold">{pet.name}</h1>
              
              <div className="mt-4 flex flex-wrap items-center gap-4 text-gray-300">
                {birthYear && deathYear && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {birthYear} — {deathYear}
                    {age && <span className="text-primary-300">({age} years)</span>}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4" />
                  {pet.views} views
                </span>
              </div>

              <p className="mt-4 text-gray-400 text-sm">
                Memorial created by <span className="text-white font-medium">{pet.ownerName}</span>
                {' '}on {format(new Date(pet.createdAt), 'MMMM d, yyyy')}
              </p>

              {/* Action buttons */}
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setLiked(!liked)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    liked ? 'bg-pink-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  {liked ? 'Loved' : 'Send Love'}
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Story */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Their Story</h2>
              <div className="prose prose-lg text-gray-600 leading-relaxed">
                <p className="whitespace-pre-line">{pet.story}</p>
              </div>
            </div>

            {/* Traits */}
            {pet.traits.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">What Made Them Special</h2>
                <div className="flex flex-wrap gap-2">
                  {pet.traits.map((trait, idx) => (
                    <span
                      key={idx}
                      className="bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-medium border border-primary-100"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Condolences */}
            <CondolenceSection petId={pet.id} condolences={pet.condolences} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info Card */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Info</h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-xs text-gray-400 uppercase tracking-wide">Name</dt>
                  <dd className="text-gray-900 font-medium">{pet.name}</dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-400 uppercase tracking-wide">Species</dt>
                  <dd className="text-gray-900 font-medium capitalize flex items-center gap-1">
                    {getSpeciesEmoji(pet.species)} {pet.species}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-400 uppercase tracking-wide">Breed</dt>
                  <dd className="text-gray-900 font-medium">{pet.breed}</dd>
                </div>
                {pet.birthDate && (
                  <div>
                    <dt className="text-xs text-gray-400 uppercase tracking-wide">Born</dt>
                    <dd className="text-gray-900 font-medium">{format(new Date(pet.birthDate), 'MMMM d, yyyy')}</dd>
                  </div>
                )}
                {pet.deathDate && (
                  <div>
                    <dt className="text-xs text-gray-400 uppercase tracking-wide">Passed</dt>
                    <dd className="text-gray-900 font-medium">{format(new Date(pet.deathDate), 'MMMM d, yyyy')}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs text-gray-400 uppercase tracking-wide">Owner</dt>
                  <dd className="text-gray-900 font-medium">{pet.ownerName}</dd>
                </div>
              </dl>
            </div>

            {/* Memorial Ad Space (Monetization) */}
            <div className="bg-gradient-to-br from-warm-100 to-warm-50 rounded-xl border border-warm-200 p-6 text-center">
              <span className="text-3xl block mb-2">🕯️</span>
              <h3 className="font-semibold text-gray-900 text-sm">Light a Virtual Candle</h3>
              <p className="text-gray-500 text-xs mt-1">Honor their memory with a lasting light</p>
              <button className="mt-3 w-full bg-warm-600 hover:bg-warm-700 text-white text-sm py-2 rounded-lg transition-colors">
                Light a Candle — $2
              </button>
            </div>

            {/* Premium Upgrade */}
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl border border-primary-200 p-6">
              <h3 className="font-semibold text-primary-900 text-sm flex items-center gap-1">
                ✨ Premium Memorial
              </h3>
              <p className="text-primary-700 text-xs mt-2 leading-relaxed">
                Upgrade to a premium memorial with unlimited photos, custom themes, video tributes, and more.
              </p>
              <button className="mt-3 w-full bg-primary-600 hover:bg-primary-700 text-white text-sm py-2 rounded-lg transition-colors">
                Upgrade — $9.99
              </button>
            </div>

            {/* Related Products (Affiliate) */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 text-sm mb-3">Remember Them</h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl">🖼️</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Custom Portrait</p>
                    <p className="text-xs text-gray-400">From $29.99</p>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl">📔</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Memory Book</p>
                    <p className="text-xs text-gray-400">From $19.99</p>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl">🌳</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Plant a Tree</p>
                    <p className="text-xs text-gray-400">From $15.00</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
