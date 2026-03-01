import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendError, sendUnauthorized } from '@/app/lib/api';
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

    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '20');

    const recentlyPlayed = await prisma.recentlyPlayed.findMany({
      where: { userId: decoded.userId },
      include: { track: true },
      orderBy: { playedAt: 'desc' },
      take: limit,
    });

    const tracks = recentlyPlayed.map((rp) => rp.track);

    return sendSuccess(tracks);
  } catch (error) {
    console.error('Get recently played error:', error);
    return sendError('Failed to fetch recently played tracks', 500, error);
  }
}
