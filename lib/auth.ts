import { NextRequest } from 'next/server';
import { verifyToken, TokenPayload } from './jwt';
import User from '@/models/User';
import connectDB from './mongodb';

export interface AuthRequest extends NextRequest {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

export async function getAuthUser(request: NextRequest): Promise<TokenPayload | null> {
  try {
    const token = request.cookies.get('token')?.value;

    if (!token) {
      return null;
    }

    const payload = verifyToken(token);
    if (!payload) {
      return null;
    }

    await connectDB();
    const user = await User.findById(payload.userId).select('isActive role').populate('role');

    if (!user || !user.isActive) {
      return null;
    }

    return {
      userId: user._id.toString(),
      email: user.email,
      role: (user.role as any).name || '',
    };
  } catch (error) {
    return null;
  }
}

export function requireAuth(handler: (req: NextRequest, user: TokenPayload) => Promise<Response>) {
  return async (req: NextRequest) => {
    const user = await getAuthUser(req);

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    return handler(req, user);
  };
}

export function requireRole(allowedRoles: string[]) {
  return (handler: (req: NextRequest, user: TokenPayload) => Promise<Response>) => {
    return requireAuth(async (req: NextRequest, user: TokenPayload) => {
      if (!allowedRoles.includes(user.role)) {
        return Response.json({ error: 'Forbidden' }, { status: 403 });
      }

      return handler(req, user);
    });
  };
}

