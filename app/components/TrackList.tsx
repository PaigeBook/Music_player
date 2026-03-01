'use client';

import React from 'react';
import { Play, Heart, MoreVertical, Music } from 'lucide-react';
import { usePlayerStore } from '@/app/store';
import type { Track } from '@/app/types';

interface TrackListProps {
  tracks: Track[];
  isLiked?: (trackId: string) => boolean;
  onLike?: (trackId: string) => void;
  onPlaylistAdd?: (trackId: string) => void;
  currentPlayingId?: string;
}

export const TrackList: React.FC<TrackListProps> = ({
  tracks,
  isLiked,
  onLike,
  onPlaylistAdd,
  currentPlayingId,
}) => {
  const playerStore = usePlayerStore();

  const handlePlayTrack = (track: Track) => {
    playerStore.setCurrentTrack(track);
    playerStore.setQueue(tracks);
    playerStore.setQueueIndex(tracks.findIndex((t) => t.id === track.id));
    playerStore.play();
  };

  const handleDoubleClick = (track: Track) => {
    handlePlayTrack(track);
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (tracks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Music className="w-16 h-16 text-white/20 mb-4" />
        <p className="text-white/40">No tracks found</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tracks.map((track, index) => (
        <div
          key={track.id}
          onDoubleClick={() => handleDoubleClick(track)}
          className={`group flex items-center gap-4 px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer ${
            currentPlayingId === track.id
              ? 'bg-cerulean-accent/20 text-cerulean-accent'
              : 'hover:bg-white/5'
          }`}
        >
          {/* Track Number / Play Button */}
          <div className="flex-shrink-0 w-8 text-center">
            <button
              onClick={() => handlePlayTrack(track)}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Play className="w-4 h-4 fill-current mx-auto" />
            </button>
            <span className="group-hover:hidden text-xs text-white/40">
              {index + 1}
            </span>
          </div>

          {/* Track Info */}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-white truncate">{track.title}</p>
            <p className="text-xs text-white/50 truncate">{track.artist}</p>
          </div>

          {/* Album */}
          <div className="hidden sm:block flex-1 min-w-0 text-xs text-white/40 truncate">
            {track.album || '—'}
          </div>

          {/* Duration & Actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="text-xs text-white/40 w-10 text-right">
              {formatDuration(track.duration)}
            </span>
            <button
              onClick={() => onLike?.(track.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg hover:bg-white/10"
            >
              <Heart
                className="w-4 h-4"
                fill={isLiked?.(track.id) ? 'currentColor' : 'none'}
              />
            </button>
            <button
              onClick={() => onPlaylistAdd?.(track.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg hover:bg-white/10"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
