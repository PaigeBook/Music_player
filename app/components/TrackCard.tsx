'use client';

import React from 'react';

import { Heart, MoreVertical, Play } from 'lucide-react';
import { usePlayerStore } from '@/app/store';
import type { Track } from '@/app/types';

interface TrackCardProps {
  track: Track;
  isLiked?: boolean;
  onLike?: (trackId: string) => void;
  onPlaylistAdd?: (trackId: string) => void;
  isPlaying?: boolean;
}

export const TrackCard: React.FC<TrackCardProps> = ({
  track,
  isLiked = false,
  onLike,
  onPlaylistAdd,
  isPlaying = false,
}) => {
  const playerStore = usePlayerStore();

  const handlePlay = () => {
    if (!isPlaying) {
      playerStore.setCurrentTrack(track);
      playerStore.setQueue([track]);
      playerStore.setQueueIndex(0);
      playerStore.play();
    } else {
      playerStore.togglePlayPause();
    }
  };

  return (
    <div className="group relative bg-card hover:bg-card/80 rounded-xl p-4 transition-all duration-300 hover:shadow-lg hover:shadow-cerulean-accent/20">
      {/* Cover Image */}
      <div className="relative mb-4 overflow-hidden rounded-lg bg-white/10">
        <div className="aspect-square relative">
          {track.coverImage ? (
            <img
              src={track.coverImage}
              alt={track.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-gradient-cerulean flex items-center justify-center">
              <span className="text-white/40">No Image</span>
            </div>
          )}
        </div>

        {/* Play Button Overlay */}
        <button
          onClick={handlePlay}
          className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <div className="p-3 rounded-full bg-cerulean-accent text-cerulean-dark hover:bg-cerulean-secondary transition-colors">
            {isPlaying ? (
              <span className="text-sm font-bold">||</span>
            ) : (
              <Play className="w-6 h-6 fill-current ml-0.5" />
            )}
          </div>
        </button>

        {/* Like Button */}
        <button
          onClick={() => onLike?.(track.id)}
          className="absolute top-2 right-2 p-2 rounded-full bg-black/40 hover:bg-cerulean-accent/60 text-white/60 hover:text-white transition-all duration-200 opacity-0 group-hover:opacity-100"
          title="Like"
        >
          <Heart
            className="w-4 h-4"
            fill={isLiked ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Info */}
      <div className="space-y-1">
        <h3 className="font-semibold text-white text-sm truncate line-clamp-2 hover:text-cerulean-accent transition-colors cursor-pointer">
          {track.title}
        </h3>
        <p className="text-xs text-white/50 truncate">{track.artist}</p>
        {track.album && (
          <p className="text-xs text-white/30 truncate">{track.album}</p>
        )}
      </div>

      {/* More Options */}
      <button
        onClick={() => onPlaylistAdd?.(track.id)}
        className="absolute bottom-4 right-4 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white/20 text-white/60 hover:text-white"
        title="More options"
      >
        <MoreVertical className="w-4 h-4" />
      </button>
    </div>
  );
};
