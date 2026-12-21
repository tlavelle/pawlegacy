'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MemorialCard from '@/components/MemorialCard';
import { getAllPets, searchPets, getSpeciesEmoji } from '@/lib/data';
import { Search, Filter } from 'lucide-react';

const species = ['all', 'dog', 'cat', 'bird', 'rabbit', 'horse', 'fish', 'reptile', 'other'] as const;

export default function MemorialsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<string>('all');

  const allPets = getAllPets();
  
  const filteredPets = allPets.filter(pet => {
    const matchesSearch = searchQuery === '' || 
      pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pet.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSpecies = selectedSpecies === 'all' || pet.species === selectedSpecies;
    
    return matchesSearch && matchesSpecies;
  });

  return (
    <>
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-warm-50 to-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-gray-900">Pet Memorials</h1>
            <p className="text-gray-500 mt-2">Browse and celebrate the lives of beloved companions</p>
          </div>
        </section>

        {/* Search & Filter */}
        <section className="bg-white border-b border-gray-100 sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, breed, or owner..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                />
              </div>

              {/* Species Filter */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
                {species.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSpecies(s)}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                      selectedSpecies === s
                        ? 'bg-primary-100 text-primary-700 border border-primary-200'
                        : 'bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {s === 'all' ? '🐾 All' : `${getSpeciesEmoji(s)} ${s.charAt(0).toUpperCase() + s.slice(1)}s`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-sm text-gray-500 mb-6">
              Showing {filteredPets.length} memorial{filteredPets.length !== 1 ? 's' : ''}
            </p>

            {filteredPets.length === 0 ? (
              <div className="text-center py-16">
                <span className="text-6xl block mb-4">🔍</span>
                <h3 className="text-xl font-semibold text-gray-900">No memorials found</h3>
                <p className="text-gray-500 mt-2">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPets.map((pet) => (
                  <MemorialCard key={pet.id} pet={pet} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
