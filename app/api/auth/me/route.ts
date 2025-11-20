import { NextRequest } from 'next/server';
import { requireAuth } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

async function handler(req: NextRequest, user: any) {
  try {
    await connectDB();

    const userData = await User.findById(user.userId).select('-password').populate('role');

    if (!userData) {
      return Response.json({ error: 'User not found' }, { status: 404 });
    }

    return Response.json({
      success: true,
      user: {
        id: userData._id,
        name: userData.name,
        email: userData.email,
        role: (userData.role as any).name,
        isActive: userData.isActive,
        createdAt: userData.createdAt,
      },
    });
  } catch (error: any) {
    return Response.json({ error: error.message || 'Failed to fetch user' }, { status: 500 });
  }
}

export const GET = requireAuth(handler);




