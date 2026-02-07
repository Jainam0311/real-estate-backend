# Setup Guide

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE real_estate_db;
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=real_estate_db
DB_USER=root
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRES_IN=7d

# Application URLs
FRONTEND_URL=http://localhost:3001

# File Upload Configuration
UPLOAD_DIR=uploads
MAX_FILE_SIZE=10485760
```

**Important:** Change `JWT_SECRET` to a strong random string in production!

### 4. Run Migrations

```bash
npm run migrate
```

This will create all necessary database tables with proper indexes and foreign keys.

### 5. Seed Initial Data (Optional)

```bash
npm run seed
```

This creates an admin user:
- Email: `admin@realestate.com`
- Password: `admin123`

### 6. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Documentation

Once the server is running, access Swagger UI at:
- http://localhost:3000/api-docs

## Testing the API

### 1. Register a User

```bash
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "buyer"
}
```

### 2. Login

```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Use the Token

Include the token in the Authorization header:
```
Authorization: Bearer <your_token_here>
```

## Common Workflows

### Seller Registration Flow

1. Register as seller: `POST /api/auth/register` with `role: "seller"`
2. Process payment (mocked): `POST /api/auth/payment`
3. Wait for admin approval (or approve via admin panel)
4. Create properties: `POST /api/properties`

### Buyer Flow

1. Register as buyer: `POST /api/auth/register` with `role: "buyer"`
2. Browse properties: `GET /api/properties`
3. Add favorites: `POST /api/favorites`
4. Request appointments: `POST /api/appointments`

### Admin Flow

1. Login with admin credentials
2. View users: `GET /api/admin/users`
3. Approve sellers: `PUT /api/admin/users/:id/approve`
4. Approve properties: `PUT /api/admin/properties/:id/approve`
5. View stats: `GET /api/admin/stats`

## Database Migrations

### Rollback Last Migration
```bash
npm run migrate:undo
```

### Rollback All Migrations
```bash
npm run migrate:undo:all
```

## Troubleshooting

### Database Connection Error

- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database exists

### Migration Errors

- Ensure database is empty or migrations are in order
- Check for foreign key constraint issues
- Verify MySQL version compatibility

### Port Already in Use

- Change `PORT` in `.env`
- Or kill the process using the port

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use strong `JWT_SECRET`
3. Configure proper CORS origins
4. Set up SSL/TLS
5. Use environment variables for all secrets
6. Set up proper logging
7. Configure database connection pooling
8. Enable rate limiting (already configured)

