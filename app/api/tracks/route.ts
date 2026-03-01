import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendError } from '@/app/lib/api';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');
    const q = searchParams.get('q');

    let where: any = {};

    if (q) {
      where = {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { artist: { contains: q, mode: 'insensitive' } },
          { album: { contains: q, mode: 'insensitive' } },
        ],
      };
    }

    const [tracks, total] = await Promise.all([
      prisma.track.findMany({
        where,
        take: limit,
        skip: offset,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.track.count({ where }),
    ]);

    return sendSuccess({
      tracks,
      total,
      limit,
      offset,
      hasMore: offset + limit < total,
    });
  } catch (error) {
    console.error('Get tracks error:', error);
    return sendError('Failed to fetch tracks', 500, error);
  }
}
