# Real Estate Web Platform - Backend API

Production-ready Node.js + Express backend for a Real Estate Web Platform (MVP).

## Tech Stack

- **Node.js** + **Express.js**
- **MySQL** with **Sequelize ORM**
- **JWT** authentication
- **Role-based** authorization
- **Swagger/OpenAPI 3.0** documentation
- **Joi** validation

## Features

- User management (Buyer, Seller, Admin)
- Property management with approval workflow
- Advanced search and filtering
- Favorites system
- Appointment scheduling (Video Call / Site Visit)
- Notification system (mocked)
- Payment flow (mocked)
- Premium listings

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file and configure (see SETUP.md for details):
```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_NAME=real_estate_db
DB_USER=root
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3001
```

3. Update database credentials in `.env`

4. Run migrations:
```bash
npm run migrate
```

5. Seed initial data (optional):
```bash
npm run seed
```

6. Start server:
```bash
npm run dev
```

## API Documentation

Once the server is running, access Swagger UI at:
- http://localhost:3000/api-docs

## User Roles

- **Buyer**: Browse properties, save favorites, request appointments
- **Seller (Builder)**: Create and manage property listings (requires payment)
- **Admin**: Approve sellers, approve/reject properties, view platform data

## Database Schema

- `users` - User accounts with role-based access
- `properties` - Property listings with approval workflow
- `appointments` - Buyer-seller appointment scheduling
- `favorites` - Buyer favorite properties
- `notifications` - System notifications

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get current user profile

### Properties
- `GET /api/properties` - List/search properties (public)
- `GET /api/properties/:id` - Get property details
- `POST /api/properties` - Create property (Seller only)
- `PUT /api/properties/:id` - Update property (Seller only)
- `DELETE /api/properties/:id` - Delete property (Seller only)

### Favorites
- `GET /api/favorites` - Get user favorites
- `POST /api/favorites` - Add favorite
- `DELETE /api/favorites/:id` - Remove favorite

### Appointments
- `GET /api/appointments` - Get user appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment

### Admin
- `GET /api/admin/users` - List all users
- `PUT /api/admin/users/:id/approve` - Approve seller
- `PUT /api/admin/users/:id/block` - Block user
- `GET /api/admin/properties` - List all properties
- `PUT /api/admin/properties/:id/approve` - Approve property
- `PUT /api/admin/properties/:id/reject` - Reject property

## Documentation

- **SETUP.md** - Detailed setup instructions including database setup
- **Swagger UI** - Interactive API documentation at `/api-docs` when server is running
- **database_setup.sql** - SQL script to create database tables
- **dummy_data.sql** - SQL script with sample data for testing

## License

ISC

