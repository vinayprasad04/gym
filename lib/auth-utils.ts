import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from './mongodb';
import User, { IUser } from './models/User';

// Read lazily so importing this module never throws during a build.
function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('Please define the JWT_SECRET environment variable');
  }
  return secret;
}

export interface JWTPayload {
  userId: string;
  phone: string;
  role: 'user' | 'admin';
  iat?: number;
  exp?: number;
}

// Generate JWT token
export function generateToken(user: IUser): string {
  const payload: JWTPayload = {
    userId: user._id.toString(),
    phone: user.phone,
    role: user.role,
  };

  return jwt.sign(payload, getJwtSecret(), {
    expiresIn: '7d', // Token expires in 7 days
  });
}

// Verify JWT token
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, getJwtSecret()) as JWTPayload;
  } catch (error) {
    return null;
  }
}

// Extract token from request
export function getTokenFromRequest(req: NextRequest): string | null {
  // First check Authorization header
  const authHeader = req.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Then check cookies
  const token = req.cookies.get('auth-token')?.value;
  return token || null;
}

// Middleware to authenticate requests
export async function authenticateRequest(req: NextRequest): Promise<{
  user: IUser | null;
  error: string | null;
}> {
  try {
    const token = getTokenFromRequest(req);

    if (!token) {
      return { user: null, error: 'No authentication token provided' };
    }

    const payload = verifyToken(token);
    if (!payload) {
      return { user: null, error: 'Invalid or expired token' };
    }

    await connectDB();
    const user = await User.findById(payload.userId).select('-password');

    if (!user) {
      return { user: null, error: 'User not found' };
    }

    return { user, error: null };
  } catch (error) {
    return { user: null, error: 'Authentication failed' };
  }
}

// Middleware to check admin role
export async function requireAdmin(req: NextRequest): Promise<{
  user: IUser | null;
  error: string | null;
}> {
  const { user, error } = await authenticateRequest(req);

  if (error) {
    return { user: null, error };
  }

  if (user?.role !== 'admin') {
    return { user: null, error: 'Admin access required' };
  }

  return { user, error: null };
}

// Create authenticated response with token cookie
export function createAuthResponse(
  data: any,
  token: string,
  status: number = 200
): NextResponse {
  const response = NextResponse.json(data, { status });

  // Set httpOnly cookie
  response.cookies.set('auth-token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
    path: '/',
  });

  return response;
}

// Clear authentication cookie
export function clearAuthResponse(data: any, status: number = 200): NextResponse {
  const response = NextResponse.json(data, { status });

  response.cookies.set('auth-token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0,
    path: '/',
  });

  return response;
}

// Helper to format user data (exclude password)
export function formatUserData(user: IUser) {
  const { password, ...userData } = user.toObject();
  return userData;
}