'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Heart, Camera, Sparkles, Check } from 'lucide-react';
import Link from 'next/link';

export default function CreateMemorialPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    species: 'dog',
    breed: '',
    birthDate: '',
    deathDate: '',
    ownerName: '',
    story: '',
    traits: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center min-h-[60vh]">
          <div className="text-center max-w-md mx-auto px-4">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Memorial Created!</h1>
            <p className="text-gray-500 mt-3 leading-relaxed">
              Your memorial for <span className="font-semibold text-gray-900">{formData.name}</span> has been created successfully. 
              Thank you for honoring their memory.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/memorials" className="btn-primary">
                View Memorials
              </Link>
              <button onClick={() => { setSubmitted(false); setStep(1); setFormData({ name: '', species: 'dog', breed: '', birthDate: '', deathDate: '', ownerName: '', story: '', traits: '' }); }} className="btn-secondary">
                Create Another
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      
      <main className="flex-1">
        {/* Header */}
        <section className="bg-gradient-to-b from-warm-50 to-white py-10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Create a Memorial</h1>
            <p className="text-gray-500 mt-2">Honor your beloved companion with a beautiful tribute</p>
          </div>
        </section>

        {/* Progress Steps */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= s ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {s}
                </div>
                {s < 3 && (
                  <div className={`w-16 h-0.5 mx-2 ${step > s ? 'bg-primary-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-12 mt-2 text-xs text-gray-500">
            <span className={step >= 1 ? 'text-primary-600 font-medium' : ''}>Pet Details</span>
            <span className={step >= 2 ? 'text-primary-600 font-medium' : ''}>Their Story</span>
            <span className={step >= 3 ? 'text-primary-600 font-medium' : ''}>Photos & Review</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            {/* Step 1: Pet Details */}
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary-500" />
                  Pet Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pet&apos;s Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                      placeholder="e.g., Buddy"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Species *</label>
                    <select
                      name="species"
                      value={formData.species}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    >
                      <option value="dog">🐕 Dog</option>
                      <option value="cat">🐈 Cat</option>
                      <option value="bird">🐦 Bird</option>
                      <option value="rabbit">🐇 Rabbit</option>
                      <option value="horse">🐴 Horse</option>
                      <option value="fish">🐟 Fish</option>
                      <option value="reptile">🦎 Reptile</option>
                      <option value="other">🐾 Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Breed</label>
                    <input
                      type="text"
                      name="breed"
                      value={formData.breed}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                      placeholder="e.g., Golden Retriever"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      name="ownerName"
                      value={formData.ownerName}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input
                      type="date"
                      name="birthDate"
                      value={formData.birthDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Passing</label>
                    <input
                      type="date"
                      name="deathDate"
                      value={formData.deathDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button type="button" onClick={() => setStep(2)} className="btn-primary">
                    Next: Their Story →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Story */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary-500" />
                  Their Story
                </h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tell us about your pet *
                  </label>
                  <textarea
                    name="story"
                    value={formData.story}
                    onChange={handleChange}
                    rows={8}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
                    placeholder="Share their story, personality, favorite activities, and the special moments you shared together..."
                    required
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Tip: Share specific memories and what made them unique.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    What made them special? (comma-separated)
                  </label>
                  <input
                    type="text"
                    name="traits"
                    value={formData.traits}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    placeholder="e.g., Loved belly rubs, Always smiling, Great with kids"
                  />
                </div>

                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setStep(1)} className="btn-secondary">
                    ← Back
                  </button>
                  <button type="button" onClick={() => setStep(3)} className="btn-primary">
                    Next: Photos →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Photos & Review */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-primary-500" />
                  Photos & Review
                </h2>

                {/* Photo Upload Area */}
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-primary-300 transition-colors cursor-pointer">
                  <Camera className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600 font-medium">Upload Photos</p>
                  <p className="text-sm text-gray-400 mt-1">Drag and drop or click to browse</p>
                  <p className="text-xs text-gray-400 mt-2">PNG, JPG up to 10MB each • Max 20 photos</p>
                  <button type="button" className="mt-4 btn-secondary text-sm">
                    Choose Files
                  </button>
                </div>

                {/* Review */}
                <div className="bg-warm-50 rounded-xl p-6 border border-warm-200">
                  <h3 className="font-semibold text-gray-900 mb-3">Review Your Memorial</h3>
                  <dl className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-gray-400">Name</dt>
                      <dd className="font-medium text-gray-900">{formData.name || '—'}</dd>
                    </div>
                    <div>
                      <dt className="text-gray-400">Species</dt>
                      <dd className="font-medium text-gray-900 capitalize">{formData.species}</dd>
                    </div>
                    <div>
                      <dt className="text-gray-400">Breed</dt>
                      <dd className="font-medium text-gray-900">{formData.breed || '—'}</dd>
                    </div>
                    <div>
                      <dt className="text-gray-400">Owner</dt>
                      <dd className="font-medium text-gray-900">{formData.ownerName || '—'}</dd>
                    </div>
                  </dl>
                  {formData.story && (
                    <div className="mt-3">
                      <dt className="text-gray-400 text-sm">Story</dt>
                      <dd className="text-gray-700 text-sm mt-1 line-clamp-3">{formData.story}</dd>
                    </div>
                  )}
                </div>

                {/* Premium Upsell */}
                <div className="bg-gradient-to-r from-primary-50 to-purple-50 rounded-xl p-5 border border-primary-100">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✨</span>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">Enhance with Premium</h4>
                      <p className="text-xs text-gray-500 mt-1">
                        Get unlimited photos, video tributes, custom themes, and priority placement for just $9.99.
                      </p>
                      <button type="button" className="mt-2 text-xs text-primary-600 font-medium hover:text-primary-700">
                        Learn about Premium →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setStep(2)} className="btn-secondary">
                    ← Back
                  </button>
                  <button type="submit" className="btn-primary flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    Create Memorial
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      </main>

      <Footer />
    </>
  );
}
