import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendError, sendUnauthorized } from '@/app/lib/api';
import { verifyToken, extractToken } from '@/app/lib/middleware';

// Get liked tracks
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

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: {
        likedTracks: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    return sendSuccess(user?.likedTracks || []);
  } catch (error) {
    console.error('Get liked tracks error:', error);
    return sendError('Failed to fetch liked tracks', 500, error);
  }
}
