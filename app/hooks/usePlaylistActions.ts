'use client';

import { useCallback } from 'react';
import { usePlayerStore } from '@/app/store';

export const usePlaylistActions = () => {
  const playerStore = usePlayerStore();
  
  const addToQueue = useCallback((tracks: any[]) => {
    playerStore.setQueue(tracks);
    
    if (tracks.length > 0 && !playerStore.currentTrack) {
      playerStore.setCurrentTrack(tracks[0]);
      playerStore.setQueueIndex(0);
    }
  }, [playerStore]);

  const playPlaylist = useCallback((tracks: any[]) => {
    playerStore.setQueue(tracks);
    
    if (tracks.length > 0) {
      playerStore.setCurrentTrack(tracks[0]);
      playerStore.setQueueIndex(0);
      playerStore.play();
    }
  }, [playerStore]);

  const queueNext = useCallback((track: any) => {
    const currentIndex = playerStore.queueIndex;
    const newQueue = [
      ...playerStore.queue.slice(0, currentIndex + 1),
      track,
      ...playerStore.queue.slice(currentIndex + 1),
    ];
    playerStore.setQueue(newQueue);
  }, [playerStore]);

  return {
    addToQueue,
    playPlaylist,
    queueNext,
  };
};
