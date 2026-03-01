'use client';

import React from 'react';
import { Music, Play, MoreVertical } from 'lucide-react';

import type { Playlist, PlaylistTrack } from '@/app/types';

interface PlaylistCardProps {
  playlist: Playlist & { tracks?: PlaylistTrack[] };
  onPlay?: (playlist: Playlist) => void;
  onEdit?: (playlistId: string) => void;
  onDelete?: (playlistId: string) => void;
}

export const PlaylistCard: React.FC<PlaylistCardProps> = ({
  playlist,
  onPlay,
  onEdit,
  onDelete: _onDelete,
}) => {
  const trackCount = playlist.tracks?.length || 0;

  return (
    <div className="group relative bg-card hover:bg-card/80 rounded-xl p-4 transition-all duration-300 hover:shadow-lg hover:shadow-cerulean-accent/20">
      {/* Cover Image / Icon */}
      <div className="relative mb-4 overflow-hidden rounded-lg bg-gradient-cerulean aspect-square flex items-center justify-center">
        {playlist.coverImage ? (
          <img
            src={playlist.coverImage}
            alt={playlist.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <Music className="w-16 h-16 text-white/40" />
        )}

        {/* Play Button Overlay */}
        <button
          onClick={() => onPlay?.(playlist)}
          className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <div className="p-3 rounded-full bg-cerulean-accent text-cerulean-dark hover:bg-cerulean-secondary transition-colors">
            <Play className="w-6 h-6 fill-current ml-0.5" />
          </div>
        </button>
      </div>

      {/* Info */}
      <div className="space-y-1">
        <h3 className="font-semibold text-white text-sm truncate line-clamp-2 hover:text-cerulean-accent transition-colors cursor-pointer">
          {playlist.name}
        </h3>
        <p className="text-xs text-white/50">
          {trackCount} {trackCount === 1 ? 'song' : 'songs'}
        </p>
      </div>

      {/* Actions */}
      <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => onEdit?.(playlist.id)}
          className="p-2 rounded-lg hover:bg-white/20 text-white/60 hover:text-white transition-colors"
          title="Edit playlist"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
