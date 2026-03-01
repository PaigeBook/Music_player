import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendNotFound, sendError } from '@/app/lib/api';
import { verifyToken, extractToken } from '@/app/lib/middleware';

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const track = await prisma.track.findUnique({
      where: { id: params.id },
    });

    if (!track) {
      return sendNotFound('Track not found');
    }

    return sendSuccess(track);
  } catch (error) {
    console.error('Get track error:', error);
    return sendError('Failed to fetch track', 500, error);
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // Record track play
  try {
    const token = extractToken(req);
    if (!token) {
      return sendSuccess({ success: true }); // Allow anonymous plays
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return sendSuccess({ success: true });
    }

    // Record recently played
    await prisma.recentlyPlayed.create({
      data: {
        userId: decoded.userId,
        trackId: params.id,
      },
    });

    return sendSuccess({ success: true });
  } catch (error) {
    console.error('Record track play error:', error);
    return sendSuccess({ success: true }); // Don't fail the whole request
  }
}
