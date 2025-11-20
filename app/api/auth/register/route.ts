import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Role from '@/models/Role';
import { generateToken } from '@/lib/jwt';
import { z } from 'zod';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { name, email, password } = registerSchema.parse(body);

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return Response.json({ error: 'User already exists' }, { status: 400 });
    }

    // Get default role (or create one if it doesn't exist)
    let defaultRole = await Role.findOne({ name: 'user' });
    if (!defaultRole) {
      defaultRole = await Role.create({
        name: 'user',
        description: 'Default user role',
        permissions: ['read'],
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: defaultRole._id,
    });

    await user.populate('role');

    // Generate token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: (user.role as any).name,
    });

    // Create response
    const response = Response.json(
      {
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: (user.role as any).name,
        },
      },
      { status: 201 }
    );

    // Set cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return Response.json({ error: error.errors[0].message }, { status: 400 });
    }

    return Response.json({ error: error.message || 'Registration failed' }, { status: 500 });
  }
}
