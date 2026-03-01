import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

class ApiClient {
  private client: AxiosInstance;
  private token: string | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: `${API_BASE_URL}/api`,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests if available
    this.client.interceptors.request.use((config: any) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });
  }

  setToken(token: string | null) {
    this.token = token;
  }

  getToken() {
    return this.token;
  }

  // Auth endpoints
  async signup(email: string, password: string, username?: string) {
    return this.client.post('/auth/signup', { email, password, username });
  }

  async login(email: string, password: string) {
    return this.client.post('/auth/login', { email, password });
  }

  async logout() {
    return this.client.post('/auth/logout');
  }

  async getCurrentUser() {
    return this.client.get('/auth/me');
  }

  // Tracks endpoints
  async getTracks(limit = 20, offset = 0) {
    return this.client.get('/tracks', { params: { limit, offset } });
  }

  async getTrack(id: string) {
    return this.client.get(`/tracks/${id}`);
  }

  async searchTracks(query: string, limit = 20) {
    return this.client.get('/tracks/search', { params: { q: query, limit } });
  }

  async getRecentlyPlayed(limit = 20) {
    return this.client.get('/tracks/recently-played', { params: { limit } });
  }

  async recordTrackPlay(trackId: string) {
    return this.client.post(`/tracks/${trackId}/play`);
  }

  // Playlists endpoints
  async getPlaylists() {
    return this.client.get('/playlists');
  }

  async getPlaylist(id: string) {
    return this.client.get(`/playlists/${id}`);
  }

  async createPlaylist(name: string, description?: string) {
    return this.client.post('/playlists', { name, description });
  }

  async updatePlaylist(id: string, data: any) {
    return this.client.put(`/playlists/${id}`, data);
  }

  async deletePlaylist(id: string) {
    return this.client.delete(`/playlists/${id}`);
  }

  async addTrackToPlaylist(playlistId: string, trackId: string) {
    return this.client.post(`/playlists/${playlistId}/tracks`, { trackId });
  }

  async removeTrackFromPlaylist(playlistId: string, trackId: string) {
    return this.client.delete(`/playlists/${playlistId}/tracks/${trackId}`);
  }

  // User endpoints
  async getProfile() {
    return this.client.get('/users/profile');
  }

  async updateProfile(data: any) {
    return this.client.put('/users/profile', data);
  }

  async getLikedTracks() {
    return this.client.get('/users/likes');
  }

  async likeTrack(trackId: string) {
    return this.client.post(`/users/likes/${trackId}`);
  }

  async unlikeTrack(trackId: string) {
    return this.client.delete(`/users/likes/${trackId}`);
  }

  // Music sources
  async getInternetArchiveTracks(query: string, limit = 20) {
    return this.client.get('/sources/archive', { params: { q: query, limit } });
  }

  async getJamendoTracks(query: string, limit = 20) {
    return this.client.get('/sources/jamendo', { params: { q: query, limit } });
  }
}

export const apiClient = new ApiClient();
