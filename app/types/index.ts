export interface User {
  id: string;
  email: string;
  username?: string;
  avatar?: string;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  coverImage?: string;
  audioUrl: string;
  duration: number;
  source: 'INTERNET_ARCHIVE' | 'JAMENDO' | 'LOCAL' | 'UPLOAD';
  sourceId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  coverImage?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  tracks?: PlaylistTrack[];
}

export interface PlaylistTrack {
  id: string;
  playlistId: string;
  trackId: string;
  order: number;
  addedAt: Date;
  track?: Track;
}

export interface RecentlyPlayed {
  id: string;
  userId: string;
  trackId: string;
  playedAt: Date;
  track?: Track;
}

export interface Session {
  id: string;
  sessionToken: string;
  userId: string;
  expires: Date;
  createdAt: Date;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  user?: User;
  token?: string;
}

export interface SearchResult {
  tracks: Track[];
  artists: string[];
  albums: string[];
  playlists: Playlist[];
}

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: 'none' | 'one' | 'all';
  queue: Track[];
  queueIndex: number;
}

export interface QueueState {
  tracks: Track[];
  currentIndex: number;
  shuffle: boolean;
  repeat: 'none' | 'one' | 'all';
}
