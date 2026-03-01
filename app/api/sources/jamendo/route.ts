import { NextRequest } from 'next/server';
import axios from 'axios';
import { sendSuccess, sendError } from '@/app/lib/api';

const JAMENDO_API_KEY = process.env.JAMENDO_API_KEY;
const JAMENDO_API_URL = 'https://api.jamendo.com/v3.0';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q');
    const limit = parseInt(searchParams.get('limit') || '20');

    if (!query) {
      return sendSuccess([]);
    }

    if (!JAMENDO_API_KEY) {
      // Return mock data if no API key
      return sendSuccess([
        {
          id: 'jamendo-demo-1',
          title: 'Sample Track from Jamendo',
          artist: 'Demo Artist',
          album: 'Demo Album',
          coverImage: 'https://via.placeholder.com/300x300',
          audioUrl: 'https://example.com/audio.mp3',
          duration: 180,
          source: 'JAMENDO',
          sourceId: 'jamendo-demo-1',
        },
      ]);
    }

    // Fetch from Jamendo API
    const response = await axios.get(`${JAMENDO_API_URL}/tracks/`, {
      params: {
        client_id: JAMENDO_API_KEY,
        search: query,
        limit,
        format: 'json',
      },
    });

    const tracks = response.data.results?.map((track: any) => ({
      id: `jamendo-${track.id}`,
      title: track.name,
      artist: track.artist_name,
      album: track.album_name,
      coverImage: track.image,
      audioUrl: track.audiodownload,
      duration: track.duration,
      source: 'JAMENDO',
      sourceId: track.id,
    })) || [];

    return sendSuccess(tracks);
  } catch (error) {
    console.error('Jamendo search error:', error);
    return sendError('Failed to search Jamendo', 500, error);
  }
}
