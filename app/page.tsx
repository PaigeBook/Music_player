'use client';

import React, { useEffect, useState } from 'react';
import { Zap, Music } from 'lucide-react';
import { TrackCard } from '@/app/components';
import { apiClient } from '@/app/lib/api-client';
import type { Track } from '@/app/types';

export default function HomePage() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTracks = async () => {
      try {
        setLoading(true);
        const response = await apiClient.getTracks(20, 0);
        setTracks(response.data.data.tracks || []);
        setError(null);
      } catch (err: any) {
        setError('Failed to load tracks');
        console.error('Error loading tracks:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTracks();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cerulean-dark via-cerulean-dark to-cerulean-dark/80">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-cerulean-dark via-cerulean-dark/80 to-transparent px-6 py-6 backdrop-blur-md">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-cerulean flex items-center justify-center">
            <Zap className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Welcome</h1>
            <p className="text-sm text-cerulean-accent">Discover your next favorite track</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
        {/* Featured Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Music className="w-6 h-6 text-cerulean-accent" />
              Popular Tracks
            </h2>
          </div>

          {error && (
            <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-200 mb-6">
              {error}
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-card rounded-xl p-4 animate-pulse space-y-3"
                >
                  <div className="aspect-square bg-white/10 rounded-lg" />
                  <div className="h-4 bg-white/10 rounded" />
                  <div className="h-3 bg-white/10 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : tracks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {tracks.map((track) => (
                <TrackCard key={track.id} track={track} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Music className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/40">No tracks found. Check back soon!</p>
            </div>
          )}
        </section>

        {/* Recently Played */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Music className="w-6 h-6 text-cerulean-secondary" />
            Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {['Rock', 'Pop', 'Jazz', 'Electronic', 'Classical', 'Hip-Hop'].map(
              (category, i) => (
                <button
                  key={i}
                  className="group relative h-40 rounded-xl overflow-hidden bg-gradient-cerulean hover:shadow-lg hover:shadow-cerulean-accent/20 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <div className="relative h-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{category}</span>
                  </div>
                </button>
              )
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
