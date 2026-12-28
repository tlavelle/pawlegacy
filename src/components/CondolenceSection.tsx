'use client';

import { useState } from 'react';
import { Heart, Send } from 'lucide-react';
import { Condolence } from '@/lib/data';
import { format } from 'date-fns';

interface CondolenceFormProps {
  petId: string;
  condolences: Condolence[];
}

export default function CondolenceSection({ petId, condolences: initialCondolences }: CondolenceFormProps) {
  const [condolences, setCondolences] = useState(initialCondolences);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [relationship, setRelationship] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newCondolence: Condolence = {
      id: `c-${Date.now()}`,
      authorName: name,
      message,
      createdAt: new Date().toISOString().split('T')[0],
      relationship: relationship || undefined,
    };

    setCondolences([newCondolence, ...condolences]);
    setName('');
    setMessage('');
    setRelationship('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
        <Heart className="w-6 h-6 text-primary-500" />
        Condolences ({condolences.length})
      </h3>

      {/* Condolence Form */}
      <form onSubmit={handleSubmit} className="bg-warm-50 rounded-xl p-6 border border-warm-200">
        <h4 className="font-semibold text-gray-800 mb-4">Leave a message of comfort</h4>
        
        {submitted && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 mb-4 text-sm">
            ✓ Thank you for your kind words. Your condolence has been added.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
              placeholder="Enter your name"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Relationship (optional)</label>
            <input
              type="text"
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
              placeholder="e.g., Friend, Neighbor"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Your Message *</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
            placeholder="Share a memory or words of comfort..."
            required
          />
        </div>

        <button
          type="submit"
          className="mt-4 btn-primary flex items-center gap-2 text-sm"
        >
          <Send className="w-4 h-4" />
          Send Condolence
        </button>
      </form>

      {/* Condolence List */}
      <div className="space-y-4">
        {condolences.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Be the first to leave a condolence message.
          </p>
        ) : (
          condolences.map((c) => (
            <div key={c.id} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{c.authorName}</p>
                  {c.relationship && (
                    <p className="text-xs text-gray-400">{c.relationship}</p>
                  )}
                </div>
                <span className="text-xs text-gray-400">
                  {format(new Date(c.createdAt), 'MMM d, yyyy')}
                </span>
              </div>
              <p className="mt-3 text-gray-600 leading-relaxed">{c.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
