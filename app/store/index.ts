import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { Track, PlayerState } from '@/app/types';

export interface MusicStore extends PlayerState {
  // Playback controls
  play: () => void;
  pause: () => void;
  togglePlayPause: () => void;
  setCurrentTrack: (track: Track | null) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;

  // Queue controls
  setQueue: (tracks: Track[]) => void;
  addToQueue: (track: Track) => void;
  removeFromQueue: (index: number) => void;
  nextTrack: () => void;
  previousTrack: () => void;
  setQueueIndex: (index: number) => void;

  // Shuffle & repeat
  toggleShuffle: () => void;
  setRepeat: (mode: 'none' | 'one' | 'all') => void;

  // Recently played
  addToRecentlyPlayed: (track: Track) => void;
}

export const usePlayerStore = create<MusicStore>()(
  subscribeWithSelector((set: any, get: any) => {
    const store: MusicStore = {
      // Initial state
      currentTrack: null,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      volume: 1,
      shuffle: false,
      repeat: 'none' as const,
      queue: [],
      queueIndex: 0,

      // Playback controls
      play: () => set({ isPlaying: true }),
      pause: () => set({ isPlaying: false }),
      togglePlayPause: () =>
        set((state: MusicStore) => ({ isPlaying: !state.isPlaying })),
      setCurrentTrack: (track: Track | null) => set({ currentTrack: track }),
      setCurrentTime: (time: number) => set({ currentTime: time }),
      setDuration: (duration: number) => set({ duration }),
      setVolume: (volume: number) => set({ volume: Math.max(0, Math.min(1, volume)) }),

      // Queue controls
      setQueue: (tracks: Track[]) => set({ queue: tracks }),
      addToQueue: (track: Track) =>
        set((state: MusicStore) => ({ queue: [...state.queue, track] })),
      removeFromQueue: (index: number) =>
        set((state: MusicStore) => ({
          queue: state.queue.filter((_: Track, i: number) => i !== index),
        })),
      nextTrack: () => {
        const state = get();
        if (state.queue.length === 0) return;

        let nextIndex = state.queueIndex + 1;
        if (nextIndex >= state.queue.length) {
          if (state.repeat === 'all') {
            nextIndex = 0;
          } else {
            return; // Stop if we're at the end
          }
        }

        set((s: MusicStore) => ({
          queueIndex: nextIndex,
          currentTrack: s.queue[nextIndex],
          currentTime: 0,
        }));
      },
      previousTrack: () => {
        const state = get();
        if (state.queue.length === 0) return;

        const previousIndex = Math.max(0, state.queueIndex - 1);
        set((s: MusicStore) => ({
          queueIndex: previousIndex,
          currentTrack: s.queue[previousIndex],
          currentTime: 0,
        }));
      },
      setQueueIndex: (index: number) => {
        const state = get();
        if (index >= 0 && index < state.queue.length) {
          set((s: MusicStore) => ({
            queueIndex: index,
            currentTrack: s.queue[index],
            currentTime: 0,
          }));
        }
      },

      // Shuffle & repeat
      toggleShuffle: () => set((state: MusicStore) => ({ shuffle: !state.shuffle })),
      setRepeat: (mode: 'none' | 'one' | 'all') => set({ repeat: mode }),

      // Recently played
      addToRecentlyPlayed: (track: Track) => {
        // This will be synced to the server in the API
        // For now, just a placeholder
        console.log('Track played:', track.title);
      },
    };
    return store;
  })
);

// Export store for external use
export interface UIStore {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  currentView: 'home' | 'search' | 'playlist' | 'profile' | 'likes';
  setCurrentView: (view: UIStore['currentView']) => void;
  selectedPlaylistId: string | null;
  setSelectedPlaylistId: (id: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showMobilePlayer: boolean;
  setShowMobilePlayer: (show: boolean) => void;
}

export const useUIStore = create<UIStore>((set: any) => ({
  sidebarOpen: true,
  toggleSidebar: () =>
    set((state: UIStore) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
  currentView: 'home',
  setCurrentView: (view: UIStore['currentView']) => set({ currentView: view }),
  selectedPlaylistId: null,
  setSelectedPlaylistId: (id: string | null) => set({ selectedPlaylistId: id }),
  searchQuery: '',
  setSearchQuery: (query: string) => set({ searchQuery: query }),
  showMobilePlayer: false,
  setShowMobilePlayer: (show: boolean) => set({ showMobilePlayer: show }),
}));
