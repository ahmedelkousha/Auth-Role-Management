# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/fullauthroledashboard
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-change-this-in-production-min-32-chars
```

**Important Notes:**
- Replace `MONGODB_URI` with your MongoDB connection string
- Generate strong random strings for `JWT_SECRET` and `NEXTAUTH_SECRET` (at least 32 characters)
- For production, use environment variables or a secrets management service

## Step 3: Start MongoDB

Make sure MongoDB is running on your system:

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud) and update MONGODB_URI accordingly
```

## Step 4: Seed the Database (Optional)

Run the seed script to create default roles:

```bash
# Using Node.js (requires .env.local to be set)
node scripts/seed.js
```

This will create three default roles:
- `user` - Default user role
- `admin` - Administrator role
- `superadmin` - Super administrator role

## Step 5: Start the Development Server

```bash
npm run dev
```

## Step 6: Access the Application

Open [http://localhost:3000](http://localhost:3000) in your browser.

## First Steps

1. **Register a new account** at `/register`
2. By default, new users get the `user` role
3. To access admin features, you need to:
   - Create an `admin` or `superadmin` role (if not seeded)
   - Update your user's role through the database or create an admin user manually

## Creating an Admin User Manually

If you need to create an admin user directly in the database:

1. Connect to your MongoDB database
2. Find a user document
3. Update the `role` field to point to an admin role's `_id`
4. Or use MongoDB Compass/CLI to update the user

Alternatively, you can uncomment the admin user creation code in `scripts/seed.ts` and run it.

## Troubleshooting

### MongoDB Connection Error
- Verify MongoDB is running
- Check your `MONGODB_URI` is correct
- Ensure network/firewall allows connections

### Authentication Not Working
- Check that `JWT_SECRET` is set and is a strong random string
- Clear browser cookies and try again
- Check browser console for errors

### Role Access Issues
- Ensure your user has the correct role assigned
- Check that roles exist in the database
- Verify role names match exactly (case-sensitive)

## Production Deployment

1. Set all environment variables in your hosting platform
2. Use a production MongoDB instance (MongoDB Atlas recommended)
3. Generate strong secrets for JWT_SECRET and NEXTAUTH_SECRET
4. Build the application: `npm run build`
5. Start the production server: `npm start`




