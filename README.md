# Full Authentication & Role Management Dashboard

A comprehensive Next.js application with full authentication and role-based access control (RBAC) features, built with MongoDB, TypeScript, and Tailwind CSS.

## Features

### Authentication
- ✅ User registration with email validation
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcrypt
- ✅ Protected routes with middleware
- ✅ Session management with HTTP-only cookies
- ✅ User profile management

### Role Management
- ✅ Create, read, update, and delete roles
- ✅ Assign permissions to roles
- ✅ Role-based access control (RBAC)
- ✅ Active/inactive role status

### User Management
- ✅ View all users
- ✅ Create new users
- ✅ Edit user details
- ✅ Assign roles to users
- ✅ Activate/deactivate users
- ✅ Search and filter users

### Dashboard
- ✅ Statistics overview
- ✅ User activity tracking
- ✅ Role management interface
- ✅ Modern and engaging UI

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Form Handling**: React Hook Form
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB database (local or cloud)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fullAuthRoleDashboard2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/fullauthroledashboard
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-nextauth-secret-change-this-in-production
   ```

   **Important**: Replace the placeholder values with your actual MongoDB connection string and generate strong secrets for JWT_SECRET and NEXTAUTH_SECRET.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/          # Authentication endpoints
│   │   ├── users/         # User management endpoints
│   │   └── roles/         # Role management endpoints
│   ├── dashboard/         # Dashboard pages
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
├── lib/                   # Utility functions
├── models/                # MongoDB models
├── middleware.ts          # Route protection middleware
└── public/                # Static assets
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/[id]` - Get user by ID
- `PUT /api/users/[id]` - Update user
- `DELETE /api/users/[id]` - Delete user

### Roles (Admin only)
- `GET /api/roles` - Get all roles
- `POST /api/roles` - Create role
- `GET /api/roles/[id]` - Get role by ID
- `PUT /api/roles/[id]` - Update role
- `DELETE /api/roles/[id]` - Delete role

## Default Roles

When a user registers, they are automatically assigned the "user" role. To create admin roles:

1. Log in as a regular user
2. Navigate to Roles (if you have admin access)
3. Create roles like "admin" or "superadmin"
4. Assign these roles to users through the Users management page

## Security Features

- Passwords are hashed using bcrypt
- JWT tokens stored in HTTP-only cookies
- Role-based access control on API routes
- Protected routes with middleware
- Input validation with Zod
- XSS protection
- CSRF protection via SameSite cookies

## Development

### Build for production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret key for JWT signing | Yes |
| `NEXTAUTH_URL` | Base URL of your application | Yes |
| `NEXTAUTH_SECRET` | Secret for NextAuth | Yes |

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Support

For support, email support@example.com or open an issue in the repository.




