/**
 * Database seeding script
 * Run this to create initial roles and admin user
 * 
 * Usage: npx ts-node scripts/seed.ts
 */

import mongoose from 'mongoose';
import connectDB from '../lib/mongodb';
import User from '../models/User';
import Role from '../models/Role';
import bcrypt from 'bcryptjs';

async function seed() {
  try {
    await connectDB();
    console.log('Connected to MongoDB');

    // Create default roles
    const roles = [
      {
        name: 'user',
        description: 'Default user role with basic permissions',
        permissions: ['read'],
        isActive: true,
      },
      {
        name: 'admin',
        description: 'Administrator role with full permissions',
        permissions: ['read', 'write', 'update', 'delete', 'manage_users', 'manage_roles'],
        isActive: true,
      },
      {
        name: 'superadmin',
        description: 'Super administrator with all permissions',
        permissions: ['read', 'write', 'update', 'delete', 'admin', 'manage_users', 'manage_roles'],
        isActive: true,
      },
    ];

    console.log('Creating roles...');
    for (const roleData of roles) {
      const existingRole = await Role.findOne({ name: roleData.name });
      if (!existingRole) {
        await Role.create(roleData);
        console.log(`Created role: ${roleData.name}`);
      } else {
        console.log(`Role already exists: ${roleData.name}`);
      }
    }

    // Create admin user (optional - uncomment to create)
    /*
    const adminRole = await Role.findOne({ name: 'admin' });
    if (adminRole) {
      const existingAdmin = await User.findOne({ email: 'admin@example.com' });
      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await User.create({
          name: 'Admin User',
          email: 'admin@example.com',
          password: hashedPassword,
          role: adminRole._id,
          isActive: true,
        });
        console.log('Created admin user: admin@example.com / admin123');
      } else {
        console.log('Admin user already exists');
      }
    }
    */

    console.log('Seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();

