/**
 * Database seeding script (JavaScript version)
 * Run this to create initial roles
 * 
 * Usage: node scripts/seed.js
 * Make sure to set MONGODB_URI in your environment
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fullauthroledashboard';

const RoleSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
  permissions: [String],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: mongoose.Schema.Types.ObjectId, ref: 'Role', required: true },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Role = mongoose.models.Role || mongoose.model('Role', RoleSchema);
const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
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

    console.log('Seeding completed!');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();

