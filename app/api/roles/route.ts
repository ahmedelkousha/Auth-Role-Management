import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import Role from '@/models/Role';
import { requireAuth, requireRole } from '@/lib/auth';
import { z } from 'zod';

const roleSchema = z.object({
  name: z.string().min(2, 'Role name must be at least 2 characters'),
  description: z.string().optional(),
  permissions: z.array(z.string()).default([]),
});

// GET all roles
async function getRoles(req: NextRequest, user: any) {
  try {
    await connectDB();

    const roles = await Role.find({ isActive: true }).sort({ createdAt: -1 });

    return Response.json({
      success: true,
      roles,
    });
  } catch (error: any) {
    return Response.json({ error: error.message || 'Failed to fetch roles' }, { status: 500 });
  }
}

// POST create role
async function createRole(req: NextRequest, user: any) {
  try {
    await connectDB();

    const body = await req.json();
    const { name, description, permissions } = roleSchema.parse(body);

    // Check if role already exists
    const existingRole = await Role.findOne({ name: name.toLowerCase() });
    if (existingRole) {
      return Response.json({ error: 'Role already exists' }, { status: 400 });
    }

    const role = await Role.create({
      name: name.toLowerCase(),
      description,
      permissions,
    });

    return Response.json(
      {
        success: true,
        role,
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return Response.json({ error: error.errors[0].message }, { status: 400 });
    }

    return Response.json({ error: error.message || 'Failed to create role' }, { status: 500 });
  }
}

export const GET = requireAuth(requireRole(['admin', 'superadmin'])(getRoles));
export const POST = requireAuth(requireRole(['admin', 'superadmin'])(createRole));

