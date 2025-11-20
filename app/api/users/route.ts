import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Role from '@/models/Role';
import { requireAuth, requireRole } from '@/lib/auth';
import { z } from 'zod';
import bcrypt from 'bcryptjs';

const createUserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.string(),
  isActive: z.boolean().optional(),
});

// GET all users
async function getUsers(req: NextRequest, user: any) {
  try {
    await connectDB();

    const users = await User.find()
      .select('-password')
      .populate('role')
      .sort({ createdAt: -1 });

    return Response.json({
      success: true,
      users: users.map((u) => ({
        id: u._id,
        name: u.name,
        email: u.email,
        role: (u.role as any).name,
        isActive: u.isActive,
        createdAt: u.createdAt,
      })),
    });
  } catch (error: any) {
    return Response.json({ error: error.message || 'Failed to fetch users' }, { status: 500 });
  }
}

// POST create user
async function createUser(req: NextRequest, user: any) {
  try {
    await connectDB();

    const body = await req.json();
    const { name, email, password, role: roleName, isActive } = createUserSchema.parse(body);

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return Response.json({ error: 'User already exists' }, { status: 400 });
    }

    // Find role
    const role = await Role.findOne({ name: roleName.toLowerCase() });
    if (!role) {
      return Response.json({ error: 'Role not found' }, { status: 404 });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role._id,
      isActive: isActive !== undefined ? isActive : true,
    });

    await newUser.populate('role');

    return Response.json(
      {
        success: true,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: (newUser.role as any).name,
          isActive: newUser.isActive,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return Response.json({ error: error.errors[0].message }, { status: 400 });
    }

    return Response.json({ error: error.message || 'Failed to create user' }, { status: 500 });
  }
}

export const GET = requireAuth(requireRole(['admin', 'superadmin'])(getUsers));
export const POST = requireAuth(requireRole(['admin', 'superadmin'])(createUser));
