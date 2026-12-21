import Link from 'next/link';
import { Eye, Heart, Calendar } from 'lucide-react';
import { Pet, getSpeciesEmoji } from '@/lib/data';

interface MemorialCardProps {
  pet: Pet;
}

export default function MemorialCard({ pet }: MemorialCardProps) {
  return (
    <Link href={`/memorials/${pet.id}`}>
      <div className="card group cursor-pointer">
        <div className="relative overflow-hidden">
          <img
            src={pet.photoUrl}
            alt={pet.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium flex items-center gap-1">
            <span>{getSpeciesEmoji(pet.species)}</span>
            <span className="capitalize">{pet.species}</span>
          </div>
          {pet.featured && (
            <div className="absolute top-3 right-3 bg-primary-500 text-white rounded-full px-3 py-1 text-xs font-medium">
              ✨ Featured
            </div>
          )}
        </div>
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
            {pet.name}
          </h3>
          <p className="text-gray-500 text-sm mt-1">{pet.breed}</p>
          
          <div className="flex items-center gap-1 mt-2 text-gray-400 text-sm">
            <Calendar className="w-3.5 h-3.5" />
            <span>
              {pet.birthDate && pet.deathDate
                ? `${new Date(pet.birthDate).getFullYear()} — ${new Date(pet.deathDate).getFullYear()}`
                : 'In loving memory'}
            </span>
          </div>

          <p className="text-gray-600 mt-3 text-sm line-clamp-2 leading-relaxed">
            {pet.story}
          </p>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <span className="text-xs text-gray-400">By {pet.ownerName}</span>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {pet.views}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5" />
                {pet.condolences.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
