import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import {
  sendSuccess,
  sendError,
  sendUnauthorized,
  sendNotFound,
  sendForbidden,
} from '@/app/lib/api';
import { verifyToken, extractToken } from '@/app/lib/middleware';

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const playlist = await prisma.playlist.findUnique({
      where: { id: params.id },
      include: {
        tracks: {
          include: {
            track: true,
          },
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!playlist) {
      return sendNotFound('Playlist not found');
    }

    return sendSuccess(playlist);
  } catch (error) {
    console.error('Get playlist error:', error);
    return sendError('Failed to fetch playlist', 500, error);
  }
}

export async function PUT(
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
      return sendForbidden('You do not have permission to edit this playlist');
    }

    const body = await req.json();
    const { name, description, coverImage } = body;

    const updatedPlaylist = await prisma.playlist.update({
      where: { id: params.id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(coverImage !== undefined && { coverImage }),
      },
    });

    return sendSuccess(updatedPlaylist);
  } catch (error) {
    console.error('Update playlist error:', error);
    return sendError('Failed to update playlist', 500, error);
  }
}

export async function DELETE(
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
      return sendForbidden('You do not have permission to delete this playlist');
    }

    await prisma.playlist.delete({
      where: { id: params.id },
    });

    return sendSuccess({ success: true }, 'Playlist deleted successfully');
  } catch (error) {
    console.error('Delete playlist error:', error);
    return sendError('Failed to delete playlist', 500, error);
  }
}
