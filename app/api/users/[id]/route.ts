import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Role from '@/models/Role';
import { requireAuth, requireRole } from '@/lib/auth';
import { z } from 'zod';
import bcrypt from 'bcryptjs';

const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  role: z.string().optional(),
  isActive: z.boolean().optional(),
});

// GET single user
async function getUser(req: NextRequest, user: any, id: string) {
  try {
    await connectDB();

    const userData = await User.findById(id).select('-password').populate('role');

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

// PUT update user
async function updateUser(req: NextRequest, user: any, id: string) {
  try {
    await connectDB();

    const body = await req.json();
    const updateData = updateUserSchema.parse(body);

    // If password is provided, hash it
    if (updateData.password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(updateData.password, salt);
    }

    // If role is provided, find the role ID
    if (updateData.role) {
      const role = await Role.findOne({ name: updateData.role.toLowerCase() });
      if (!role) {
        return Response.json({ error: 'Role not found' }, { status: 404 });
      }
      updateData.role = role._id;
    }

    const userData = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    })
      .select('-password')
      .populate('role');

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
      },
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return Response.json({ error: error.errors[0].message }, { status: 400 });
    }

    return Response.json({ error: error.message || 'Failed to update user' }, { status: 500 });
  }
}

// DELETE user
async function deleteUser(req: NextRequest, user: any, id: string) {
  try {
    await connectDB();

    const userData = await User.findByIdAndUpdate(id, { isActive: false }, { new: true });

    if (!userData) {
      return Response.json({ error: 'User not found' }, { status: 404 });
    }

    return Response.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error: any) {
    return Response.json({ error: error.message || 'Failed to delete user' }, { status: 500 });
  }
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return requireAuth(requireRole(['admin', 'superadmin'])((r, u) => getUser(r, u, id)))(req);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return requireAuth(requireRole(['admin', 'superadmin'])((r, u) => updateUser(r, u, id)))(req);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return requireAuth(requireRole(['admin', 'superadmin'])((r, u) => deleteUser(r, u, id)))(req);
}

