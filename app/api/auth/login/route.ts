import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendError, sendValidationError, sendUnauthorized } from '@/app/lib/api';
import { comparePasswords } from '@/app/utils/password';
import { generateToken } from '@/app/utils/jwt';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    // Validation
    if (!email || !password) {
      return sendValidationError('Email and password are required');
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return sendUnauthorized('Invalid email or password');
    }

    // Compare passwords
    const isPasswordValid = await comparePasswords(password, user.passwordHash);
    if (!isPasswordValid) {
      return sendUnauthorized('Invalid email or password');
    }

    // Generate token
    const token = generateToken(user.id, user.email);

    return sendSuccess(
      {
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          avatar: user.avatar,
        },
        token,
      },
      'Logged in successfully'
    );
  } catch (error) {
    console.error('Login error:', error);
    return sendError('Internal server error', 500, error);
  }
}
