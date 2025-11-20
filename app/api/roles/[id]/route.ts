import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import Role from '@/models/Role';
import { requireAuth, requireRole } from '@/lib/auth';
import { z } from 'zod';

const updateRoleSchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional(),
  permissions: z.array(z.string()).optional(),
  isActive: z.boolean().optional(),
});

// GET single role
async function getRole(req: NextRequest, user: any, id: string) {
  try {
    await connectDB();

    const role = await Role.findById(id);

    if (!role) {
      return Response.json({ error: 'Role not found' }, { status: 404 });
    }

    return Response.json({
      success: true,
      role,
    });
  } catch (error: any) {
    return Response.json({ error: error.message || 'Failed to fetch role' }, { status: 500 });
  }
}

// PUT update role
async function updateRole(req: NextRequest, user: any, id: string) {
  try {
    await connectDB();

    const body = await req.json();
    const updateData = updateRoleSchema.parse(body);

    if (updateData.name) {
      updateData.name = updateData.name.toLowerCase();
    }

    const role = await Role.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!role) {
      return Response.json({ error: 'Role not found' }, { status: 404 });
    }

    return Response.json({
      success: true,
      role,
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return Response.json({ error: error.errors[0].message }, { status: 400 });
    }

    return Response.json({ error: error.message || 'Failed to update role' }, { status: 500 });
  }
}

// DELETE role
async function deleteRole(req: NextRequest, user: any, id: string) {
  try {
    await connectDB();

    const role = await Role.findByIdAndUpdate(id, { isActive: false }, { new: true });

    if (!role) {
      return Response.json({ error: 'Role not found' }, { status: 404 });
    }

    return Response.json({
      success: true,
      message: 'Role deleted successfully',
    });
  } catch (error: any) {
    return Response.json({ error: error.message || 'Failed to delete role' }, { status: 500 });
  }
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return requireAuth(requireRole(['admin', 'superadmin'])((r, u) => getRole(r, u, id)))(req);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return requireAuth(requireRole(['admin', 'superadmin'])((r, u) => updateRole(r, u, id)))(req);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return requireAuth(requireRole(['admin', 'superadmin'])((r, u) => deleteRole(r, u, id)))(req);
}

