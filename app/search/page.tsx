'use client';

import React, { useEffect, useState } from 'react';
import { Search, Music } from 'lucide-react';
import { SearchBar, TrackCard } from '@/app/components';
import { useUIStore } from '@/app/store';
import { apiClient } from '@/app/lib/api-client';
import type { Track } from '@/app/types';

export default function SearchPage() {
  const { searchQuery } = useUIStore();
  const [results, setResults] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (!searchQuery) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    const performSearch = async () => {
      try {
        setLoading(true);
        setHasSearched(true);
        const response = await apiClient.searchTracks(searchQuery);
        setResults(response.data.data.tracks || []);
      } catch (err) {
        console.error('Search error:', err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(performSearch, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cerulean-dark via-cerulean-dark to-cerulean-dark/80">
      {/* Header with Search */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-cerulean-dark via-cerulean-dark/80 to-transparent px-6 py-8 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <Search className="w-6 h-6 text-cerulean-accent" />
          <SearchBar />
        </div>
      </div>

      {/* Results */}
      <div className="px-6 py-8">
        {!hasSearched ? (
          <div className="text-center py-20">
            <Music className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-xl font-semibold text-white mb-2">
              Search for tracks, artists, or albums
            </p>
            <p className="text-white/50">Start typing to discover music</p>
          </div>
        ) : loading ? (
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
        ) : results.length > 0 ? (
          <div>
            <p className="text-sm text-white/50 mb-6">
              Found {results.length} results for &quot;{searchQuery}&quot;
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {results.map((track) => (
                <TrackCard key={track.id} track={track} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <Music className="w-16 h-16 text-white/20 mx-auto mb-4" />
            <p className="text-white/50">No results found for &quot;{searchQuery}&quot;</p>
          </div>
        )}
      </div>
    </div>
  );
}
