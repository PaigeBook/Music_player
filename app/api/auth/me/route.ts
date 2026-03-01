import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendUnauthorized } from '@/app/lib/api';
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

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        email: true,
        username: true,
        avatar: true,
        bio: true,
        createdAt: true,
      },
    });

    if (!user) {
      return sendUnauthorized('User not found');
    }

    return sendSuccess(user);
  } catch (error) {
    console.error('Get current user error:', error);
    return sendUnauthorized('Invalid token');
  }
}
