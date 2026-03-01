'use client';

import { useEffect, useRef, useCallback } from 'react';
import { Howl } from 'howler';
import { usePlayerStore } from '@/app/store';
import type { Track } from '@/app/types';

export const useAudioPlayer = () => {
  const howlRef = useRef<Howl | null>(null);
  const playerStore = usePlayerStore();

  const createHowlInstance = useCallback((track: Track) => {
    // Destroy existing instance
    if (howlRef.current) {
      howlRef.current.unload();
    }

    howlRef.current = new Howl({
      src: [track.audioUrl],
      html5: true,
      autoplay: false,
      volume: playerStore.volume,
      onload: () => {
        playerStore.setDuration(howlRef.current?.duration() || 0);
      },
      onplay: () => {
        playerStore.play();
        updateProgress();
      },
      onpause: () => {
        playerStore.pause();
      },
      onstop: () => {
        playerStore.pause();
        playerStore.setCurrentTime(0);
      },
      onend: () => {
        playerStore.nextTrack();
      },
    });
  }, [playerStore]);

  const updateProgress = useCallback(() => {
    if (!howlRef.current) return;

    const currentTime = howlRef.current.seek() as number;
    playerStore.setCurrentTime(currentTime);

    // Continue updating while playing
    if (playerStore.isPlaying && howlRef.current.playing()) {
      requestAnimationFrame(updateProgress);
    }
  }, [playerStore]);

  const play = useCallback(() => {
    if (howlRef.current) {
      howlRef.current.play();
      updateProgress();
    }
  }, [updateProgress]);

  const pause = useCallback(() => {
    if (howlRef.current) {
      howlRef.current.pause();
    }
  }, []);

  const seek = useCallback((time: number) => {
    if (howlRef.current) {
      howlRef.current.seek(time);
      playerStore.setCurrentTime(time);
    }
  }, [playerStore]);

  const setVolume = useCallback((volume: number) => {
    const normalizedVolume = Math.max(0, Math.min(1, volume));
    playerStore.setVolume(normalizedVolume);
    if (howlRef.current) {
      howlRef.current.volume(normalizedVolume);
    }
  }, [playerStore]);

  const stop = useCallback(() => {
    if (howlRef.current) {
      howlRef.current.stop();
    }
  }, []);

  // Update volume when store volume changes externally
  useEffect(() => {
    if (howlRef.current) {
      howlRef.current.volume(playerStore.volume);
    }
  }, [playerStore.volume]);

  // Handle track changes
  useEffect(() => {
    if (!playerStore.currentTrack) return;

    createHowlInstance(playerStore.currentTrack);

    // Auto-play if was playing before
    if (playerStore.isPlaying) {
      setTimeout(() => {
        play();
      }, 100);
    }
  }, [playerStore.currentTrack, createHowlInstance, play, playerStore.isPlaying]);

  // Handle play/pause state changes
  useEffect(() => {
    if (!howlRef.current) return;

    if (playerStore.isPlaying) {
      if (!howlRef.current.playing()) {
        play();
      }
    } else {
      if (howlRef.current.playing()) {
        pause();
      }
    }
  }, [playerStore.isPlaying, play, pause]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (howlRef.current) {
        howlRef.current.unload();
      }
    };
  }, []);

  return {
    play,
    pause,
    stop,
    seek,
    setVolume,
    isPlaying: playerStore.isPlaying,
    currentTime: playerStore.currentTime,
    duration: playerStore.duration,
    volume: playerStore.volume,
  };
};
