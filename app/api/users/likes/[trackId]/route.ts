import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendError, sendUnauthorized, sendNotFound } from '@/app/lib/api';
import { verifyToken, extractToken } from '@/app/lib/middleware';

// Like a track
export async function POST(
  req: NextRequest,
  { params }: { params: { trackId: string } }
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

    // Check if track exists
    const track = await prisma.track.findUnique({
      where: { id: params.trackId },
    });

    if (!track) {
      return sendNotFound('Track not found');
    }

    // Check if already liked
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: {
        likedTracks: {
          where: { id: params.trackId },
        },
      },
    });

    if (user?.likedTracks.length === 0) {
      // Add like
      await prisma.user.update({
        where: { id: decoded.userId },
        data: {
          likedTracks: {
            connect: { id: params.trackId },
          },
        },
      });
    }

    return sendSuccess({ success: true }, 'Track liked');
  } catch (error) {
    console.error('Like track error:', error);
    return sendError('Failed to like track', 500, error);
  }
}

// Unlike a track
export async function DELETE(
  req: NextRequest,
  { params }: { params: { trackId: string } }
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

    // Remove like
    await prisma.user.update({
      where: { id: decoded.userId },
      data: {
        likedTracks: {
          disconnect: { id: params.trackId },
        },
      },
    });

    return sendSuccess({ success: true }, 'Track unliked');
  } catch (error) {
    console.error('Unlike track error:', error);
    return sendError('Failed to unlike track', 500, error);
  }
}
