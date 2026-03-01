'use client';

import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { TrackCard } from '@/app/components';
import { apiClient } from '@/app/lib/api-client';
import type { Track } from '@/app/types';

export default function LikedSongsPage() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLikedTracks = async () => {
      try {
        setLoading(true);
        const response = await apiClient.getLikedTracks();
        setTracks(response.data.data || []);
        setError(null);
      } catch (err: any) {
        setError('Failed to load liked tracks');
        console.error('Error loading liked tracks:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLikedTracks();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cerulean-dark via-cerulean-dark to-cerulean-dark/80">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-cerulean-dark via-cerulean-dark/80 to-transparent px-6 py-6 backdrop-blur-md border-b border-cerulean-accent/20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cerulean-accent to-cerulean-secondary flex items-center justify-center">
            <Heart className="w-7 h-7 text-white fill-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Liked Songs</h1>
            <p className="text-sm text-cerulean-accent/80">
              {tracks.length} {tracks.length === 1 ? 'song' : 'songs'}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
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
              <TrackCard
                key={track.id}
                track={track}
                isLiked={true}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Heart className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-xl font-semibold text-white mb-2">
              No liked songs yet
            </p>
            <p className="text-white/50">
              Start liking songs to add them to your collection
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
