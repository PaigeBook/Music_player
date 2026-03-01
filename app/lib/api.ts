import { NextResponse } from 'next/server';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export const sendSuccess = <T>(
  data: T,
  message?: string,
  status: number = 200
) => {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
    } as ApiResponse<T>,
    { status }
  );
};

export const sendError = (
  message: string,
  status: number = 400,
  error?: any
) => {
  return NextResponse.json(
    {
      success: false,
      message,
      error: error?.message || error,
    } as ApiResponse,
    { status }
  );
};

export const sendNotFound = (message: string = 'Not found') => {
  return sendError(message, 404);
};

export const sendUnauthorized = (message: string = 'Unauthorized') => {
  return sendError(message, 401);
};

export const sendForbidden = (message: string = 'Forbidden') => {
  return sendError(message, 403);
};

export const sendValidationError = (message: string = 'Validation error') => {
  return sendError(message, 422);
};
