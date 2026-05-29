# Todo App Backend

Express.js backend for the full-stack Todo App with JWT authentication, MongoDB database, and RESTful API endpoints.

## Features

- User authentication with JWT (access & refresh tokens)
- Password hashing with bcrypt
- MongoDB database integration
- Protected routes with JWT middleware
- CRUD operations for todos
- Error handling and validation
- CORS support for frontend integration

## Technology Stack

- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Zod** - Schema validation
- **TypeScript** - Type safety

## Project Structure

```
server/
├── src/
│   ├── config/
│   │   ├── database.ts       # MongoDB connection
│   │   └── env.ts            # Environment configuration
│   ├── controllers/
│   │   ├── authController.ts # Auth logic
│   │   └── todoController.ts # Todo CRUD logic
│   ├── models/
│   │   ├── User.ts           # User schema
│   │   ├── Todo.ts           # Todo schema
│   │   └── index.ts
│   ├── routes/
│   │   ├── auth.ts           # Auth endpoints
│   │   ├── todos.ts          # Todo endpoints
│   │   └── index.ts
│   ├── middleware/
│   │   ├── auth.ts           # JWT verification
│   │   └── errorHandler.ts   # Error handling
│   ├── utils/
│   │   ├── jwt.ts            # JWT utilities
│   │   ├── password.ts       # Password utilities
│   │   └── responses.ts      # Response formatting
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   └── index.ts              # Express app entry point
├── package.json
├── tsconfig.json
├── .env
├── .env.example
└── README.md
```

## Installation

### Prerequisites

- Node.js 18+
- npm or pnpm
- MongoDB (local or cloud instance)

### Setup

1. Install dependencies:
```bash
cd server
pnpm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update environment variables in `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/todo-app
JWT_SECRET=your-secret-key-min-8-chars
JWT_REFRESH_SECRET=your-refresh-secret-min-8-chars
PORT=5000
FRONTEND_URL=http://localhost:3000
```

4. Start MongoDB (if using local instance):
```bash
mongod
```

5. Start the development server:
```bash
pnpm dev
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

#### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "accessToken": "...",
    "refreshToken": "..."
  },
  "message": "User registered successfully"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

Response: (same as register)

#### Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "..."
}
```

Response:
```json
{
  "success": true,
  "data": {
    "accessToken": "..."
  },
  "message": "Token refreshed successfully"
}
```

### Todos

All todo endpoints require authentication. Include the access token in the Authorization header:
```
Authorization: Bearer <accessToken>
```

#### Get All Todos
```http
GET /api/todos
Authorization: Bearer <accessToken>
```

Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "userId": "...",
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "completed": false,
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "message": "Todos retrieved successfully"
}
```

#### Create Todo
```http
POST /api/todos
Content-Type: application/json
Authorization: Bearer <accessToken>

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

Response: (returns created todo object)

#### Update Todo
```http
PUT /api/todos/:id
Content-Type: application/json
Authorization: Bearer <accessToken>

{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

Response: (returns updated todo object)

#### Delete Todo
```http
DELETE /api/todos/:id
Authorization: Bearer <accessToken>
```

Response:
```json
{
  "success": true,
  "data": null,
  "message": "Todo deleted successfully"
}
```

#### Toggle Todo Completion
```http
PATCH /api/todos/:id/toggle
Authorization: Bearer <accessToken>
```

Response: (returns updated todo with toggled completion status)

## Error Handling

All error responses follow this format:
```json
{
  "success": false,
  "error": "Error message"
}
```

Common status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for access tokens (min 8 characters)
- `JWT_REFRESH_SECRET` - Secret key for refresh tokens (min 8 characters)
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 5000)
- `FRONTEND_URL` - Frontend URL for CORS

## Development

### Type Checking
```bash
pnpm typecheck
```

### Build
```bash
pnpm build
```

### Start Production Server
```bash
pnpm start
```

## Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens with expiration (15 min access, 7 days refresh)
- CORS configured for frontend origin
- Input validation with Zod
- Protected routes with authentication middleware
- Error messages don't expose sensitive data

## Token Details

- **Access Token**: Expires in 15 minutes
- **Refresh Token**: Expires in 7 days
- Refresh tokens are used to get new access tokens without re-authenticating

## Database Schema

### User
- `_id`: ObjectId
- `email`: String (unique, indexed)
- `password`: String (hashed)
- `name`: String
- `createdAt`: Date
- `updatedAt`: Date

### Todo
- `_id`: ObjectId
- `userId`: ObjectId (reference to User, indexed)
- `title`: String
- `description`: String (optional)
- `completed`: Boolean (default: false)
- `createdAt`: Date
- `updatedAt`: Date
