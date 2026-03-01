import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendError, sendUnauthorized, sendValidationError } from '@/app/lib/api';
import { verifyToken, extractToken } from '@/app/lib/middleware';

export async function GET(req: NextRequest) {
  try {
    const token = extractToken(req);

    if (!token) {
      return sendUnauthorized('No token provided');
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return sendUnauthorized('Invalid token');
    }

    const playlists = await prisma.playlist.findMany({
      where: { userId: decoded.userId },
      include: {
        tracks: {
          include: {
            track: true,
          },
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return sendSuccess(playlists);
  } catch (error) {
    console.error('Get playlists error:', error);
    return sendError('Failed to fetch playlists', 500, error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const token = extractToken(req);

    if (!token) {
      return sendUnauthorized('No token provided');
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return sendUnauthorized('Invalid token');
    }

    const body = await req.json();
    const { name, description, coverImage } = body;

    if (!name) {
      return sendValidationError('Playlist name is required');
    }

    const playlist = await prisma.playlist.create({
      data: {
        name,
        description,
        coverImage,
        userId: decoded.userId,
      },
    });

    return sendSuccess(playlist, 'Playlist created successfully', 201);
  } catch (error) {
    console.error('Create playlist error:', error);
    return sendError('Failed to create playlist', 500, error);
  }
}
