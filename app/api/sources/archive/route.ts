import { NextRequest } from 'next/server';
import axios from 'axios';
import { sendSuccess, sendError } from '@/app/lib/api';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q');
    const limit = parseInt(searchParams.get('limit') || '20');

    if (!query) {
      return sendSuccess([]);
    }

    // Fetch from Internet Archive API
    const response = await axios.get(
      'https://archive.org/advancedsearch.php',
      {
        params: {
          q: `${query} AND mediatype:audio`,
          fl: ['identifier', 'title', 'creator', 'date'],
          output: 'json',
          rows: limit,
        },
      }
    );

    const tracks = response.data.response.docs?.map((doc: any) => ({
      id: doc.identifier,
      title: doc.title || 'Unknown Title',
      artist: doc.creator?.[0] || 'Unknown Artist',
      album: 'Internet Archive',
      coverImage: `https://archive.org/services/get-item-image.php?identifier=${doc.identifier}`,
      audioUrl: `https://archive.org/download/${doc.identifier}/${doc.identifier}_vbrmp3.m3u`,
      duration: 0,
      source: 'INTERNET_ARCHIVE',
      sourceId: doc.identifier,
    })) || [];

    return sendSuccess(tracks);
  } catch (error) {
    console.error('Internet Archive search error:', error);
    return sendError('Failed to search Internet Archive', 500, error);
  }
}
