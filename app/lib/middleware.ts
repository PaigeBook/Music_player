import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/app/utils/jwt';

export { verifyToken };

export const withAuth = async (
  req: NextRequest,
  handler: (req: NextRequest, token: any) => Promise<any>
) => {
  const token = req.headers.get('authorization')?.split(' ')[1];

  if (!token) {
    return NextResponse.json(
      { success: false, message: 'Unauthorized: No token provided' },
      { status: 401 }
    );
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return NextResponse.json(
      { success: false, message: 'Unauthorized: Invalid token' },
      { status: 401 }
    );
  }

  return handler(req, decoded);
};

export const getCookie = (req: NextRequest, name: string): string | null => {
  return req.cookies.get(name)?.value || null;
};

export const extractToken = (req: NextRequest): string | null => {
  // Try to get from Authorization header
  const authHeader = req.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Try to get from cookies
  return req.cookies.get('token')?.value || null;
};
