import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import {
  sendSuccess,
  sendError,
  sendUnauthorized,
  sendNotFound,
  sendValidationError,
  sendForbidden,
} from '@/app/lib/api';
import { verifyToken, extractToken } from '@/app/lib/middleware';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = extractToken(req);

    if (!token) {
      return sendUnauthorized('No token provided');
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return sendUnauthorized('Invalid token');
    }

    // Check ownership
    const playlist = await prisma.playlist.findUnique({
      where: { id: params.id },
    });

    if (!playlist) {
      return sendNotFound('Playlist not found');
    }

    if (playlist.userId !== decoded.userId) {
      return sendForbidden('You do not have permission to modify this playlist');
    }

    const body = await req.json();
    const { trackId } = body;

    if (!trackId) {
      return sendValidationError('Track ID is required');
    }

    // Check if track exists
    const track = await prisma.track.findUnique({
      where: { id: trackId },
    });

    if (!track) {
      return sendNotFound('Track not found');
    }

    // Get the next order number
    const lastTrack = await prisma.playlistTrack.findFirst({
      where: { playlistId: params.id },
      orderBy: { order: 'desc' },
    });

    const nextOrder = (lastTrack?.order || 0) + 1;

    // Add track to playlist
    const playlistTrack = await prisma.playlistTrack.create({
      data: {
        playlistId: params.id,
        trackId,
        order: nextOrder,
      },
      include: {
        track: true,
      },
    });

    return sendSuccess(playlistTrack, 'Track added to playlist', 201);
  } catch (error) {
    console.error('Add track to playlist error:', error);
    return sendError('Failed to add track to playlist', 500, error);
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string; trackId: string } }
) {
  try {
    const token = extractToken(req);

    if (!token) {
      return sendUnauthorized('No token provided');
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return sendUnauthorized('Invalid token');
    }

    // Check ownership
    const playlist = await prisma.playlist.findUnique({
      where: { id: params.id },
    });

    if (!playlist) {
      return sendNotFound('Playlist not found');
    }

    if (playlist.userId !== decoded.userId) {
      return sendForbidden('You do not have permission to modify this playlist');
    }

    // Remove track from playlist
    await prisma.playlistTrack.deleteMany({
      where: {
        playlistId: params.id,
        trackId: params.trackId,
      },
    });

    return sendSuccess({ success: true }, 'Track removed from playlist');
  } catch (error) {
    console.error('Remove track from playlist error:', error);
    return sendError('Failed to remove track from playlist', 500, error);
  }
}
