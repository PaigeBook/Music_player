'use client';

import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useUIStore } from '@/app/store';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  debounceMs?: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = 'Search tracks, artists, albums...',
  debounceMs = 300,
}) => {
  const { searchQuery, setSearchQuery } = useUIStore();
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [debounceTimeout, setDebounceTimeout] = useState<NodeJS.Timeout | null>(
    null
  );

  useEffect(() => {
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }

    const timeout = setTimeout(() => {
      setSearchQuery(localQuery);
      onSearch?.(localQuery);
    }, debounceMs);

    setDebounceTimeout(timeout);

    return () => clearTimeout(timeout);
  }, [localQuery, onSearch, debounceMs, setSearchQuery]);

  const handleClear = () => {
    setLocalQuery('');
    setSearchQuery('');
    onSearch?.('');
  };

  return (
    <div className="relative flex-1 max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
        <input
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-2 bg-white/10 border border-cerulean-accent/30 rounded-full text-white placeholder-white/50 focus:outline-none focus:border-cerulean-accent focus:ring-2 focus:ring-cerulean-accent/20 transition-all duration-200"
        />
        {localQuery && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
