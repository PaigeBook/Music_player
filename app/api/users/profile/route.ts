import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendError, sendUnauthorized, sendNotFound } from '@/app/lib/api';
import { verifyToken, extractToken } from '@/app/lib/middleware';

// Get user profile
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
        updatedAt: true,
      },
    });

    if (!user) {
      return sendNotFound('User not found');
    }

    return sendSuccess(user);
  } catch (error) {
    console.error('Get profile error:', error);
    return sendError('Failed to fetch profile', 500, error);
  }
}

// Update user profile
export async function PUT(req: NextRequest) {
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
    const { username, avatar, bio } = body;

    const user = await prisma.user.update({
      where: { id: decoded.userId },
      data: {
        ...(username && { username }),
        ...(avatar !== undefined && { avatar }),
        ...(bio !== undefined && { bio }),
      },
      select: {
        id: true,
        email: true,
        username: true,
        avatar: true,
        bio: true,
      },
    });

    return sendSuccess(user, 'Profile updated successfully');
  } catch (error) {
    console.error('Update profile error:', error);
    return sendError('Failed to update profile', 500, error);
  }
}
