'use client';

import React, { useRef } from 'react';
import { usePlayerStore } from '@/app/store';
import { useAudioPlayer } from '@/app/hooks/useAudioPlayer';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Shuffle,
  Repeat,
  Repeat1,
} from 'lucide-react';

export const AudioPlayer: React.FC = () => {
  const playerStore = usePlayerStore();
  const audioPlayer = useAudioPlayer();
  const progressRef = useRef<HTMLDivElement>(null);

  const formatTime = (seconds: number): string => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * playerStore.duration;
    audioPlayer.seek(newTime);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    audioPlayer.setVolume(parseFloat(e.target.value));
  };

  const getRepeatIcon = () => {
    switch (playerStore.repeat) {
      case 'one':
        return <Repeat1 className="w-4 h-4" />;
      case 'all':
        return <Repeat className="w-4 h-4 text-cerulean-accent" />;
      default:
        return <Repeat className="w-4 h-4" />;
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 w-full bg-player backdrop-blur-xl border-t border-cerulean-accent/20 px-4 py-3 z-50">
      <div className="flex items-center gap-4 max-w-full">
        {/* Track Info */}
        <div className="hidden sm:flex items-center gap-3 min-w-0 w-1/4">
          {playerStore.currentTrack?.coverImage && (
            <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={playerStore.currentTrack.coverImage}
                alt={playerStore.currentTrack.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white truncate">
              {playerStore.currentTrack?.title || 'No track playing'}
            </p>
            <p className="text-xs text-cerulean-accent/60 truncate">
              {playerStore.currentTrack?.artist || '—'}
            </p>
          </div>
        </div>

        {/* Player Controls */}
        <div className="flex-1 flex flex-col gap-2">
          {/* Controls */}
          <div className="flex items-center justify-center gap-2 sm:gap-4">
            <button
              onClick={() => playerStore.toggleShuffle()}
              className={`p-2 rounded-lg transition-colors ${
                playerStore.shuffle
                  ? 'text-cerulean-accent bg-cerulean-accent/20'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
              title="Shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              onClick={() => audioPlayer.pause()}
              className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              title="Previous"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            <button
              onClick={() => playerStore.togglePlayPause()}
              className="p-3 rounded-full bg-cerulean-accent text-cerulean-dark hover:bg-cerulean-secondary transition-colors"
              title={playerStore.isPlaying ? 'Pause' : 'Play'}
            >
              {playerStore.isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>

            <button
              onClick={() => playerStore.nextTrack()}
              className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              title="Next"
            >
              <SkipForward className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                const modes: Array<'none' | 'one' | 'all'> = ['none', 'one', 'all'];
                const currentIndex = modes.indexOf(playerStore.repeat);
                const nextIndex = (currentIndex + 1) % modes.length;
                playerStore.setRepeat(modes[nextIndex]);
              }}
              className={`p-2 rounded-lg transition-colors ${
                playerStore.repeat !== 'none'
                  ? 'text-cerulean-accent bg-cerulean-accent/20'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
              title="Repeat"
            >
              {getRepeatIcon()}
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/50 w-10 text-right">
              {formatTime(playerStore.currentTime)}
            </span>
            <div
              ref={progressRef}
              onClick={handleProgressClick}
              className="flex-1 h-1 bg-white/20 rounded-full cursor-pointer group"
            >
              <div
                className="h-full bg-cerulean-accent rounded-full transition-all group-hover:bg-gradient-to-r group-hover:from-cerulean-primary group-hover:to-cerulean-accent"
                style={{
                  width: `${
                    playerStore.duration
                      ? (playerStore.currentTime / playerStore.duration) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
            <span className="text-xs text-white/50 w-10">
              {formatTime(playerStore.duration)}
            </span>
          </div>
        </div>

        {/* Volume Control */}
        <div className="hidden sm:flex items-center gap-2 w-1/4 justify-end">
          <div className="relative group">
            <div className="flex items-center gap-2 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
              {playerStore.volume === 0 ? (
                <VolumeX className="w-4 h-4 text-white/60" />
              ) : (
                <Volume2 className="w-4 h-4 text-white/60" />
              )}
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={playerStore.volume}
                onChange={handleVolumeChange}
                className="w-20 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-cerulean-accent"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
