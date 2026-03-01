import { NextRequest } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { sendSuccess, sendError, sendValidationError } from '@/app/lib/api';
import { hashPassword } from '@/app/utils/password';
import { generateToken } from '@/app/utils/jwt';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password, username } = body;

    // Validation
    if (!email || !password) {
      return sendValidationError('Email and password are required');
    }

    if (password.length < 6) {
      return sendValidationError('Password must be at least 6 characters');
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return sendError('Email already registered', 400);
    }

    // Hash password and create user
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        email,
        username: username || email.split('@')[0],
        passwordHash,
      },
    });

    // Generate token
    const token = generateToken(user.id, user.email);

    return sendSuccess(
      {
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
        },
        token,
      },
      'User registered successfully',
      201
    );
  } catch (error) {
    console.error('Signup error:', error);
    return sendError('Internal server error', 500, error);
  }
}
