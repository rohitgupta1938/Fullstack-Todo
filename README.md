# Full-Stack Todo App
full-stack Todo application built with **Next.js 16**, **Express.js**, **MongoDB**, **Redux Toolkit**, **TypeScript**, and **Tailwind CSS**. Features secure JWT authentication, real-time CRUD operations, and a responsive UI.

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (local or cloud)
- pnpm

### Installation

1. **Clone and install dependencies**:
```bash
# Install frontend dependencies
pnpm install

# Install backend dependencies
cd server
pnpm install
cd ..
```

2. **Configure environment variables**:

Frontend (`.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Backend (`server/.env`):
```env
MONGODB_URI=mongodb://localhost:27017/todo-app
JWT_SECRET=dev-secret-key-min-8-chars-12345
JWT_REFRESH_SECRET=dev-refresh-secret-key-min-8-chars-12345
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
```

3. **Start MongoDB**:
```bash
mongod
```

4. **Run the application**:

In one terminal (backend):
```bash
cd server
pnpm dev
```

In another terminal (frontend):
```bash
pnpm dev
```

Frontend runs at `http://localhost:3000`  
Backend runs at `http://localhost:5000`

## Project Structure

```
project-root/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth routes
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/              # Protected dashboard routes
│   │   ├── dashboard/page.tsx
│   │   └── layout.tsx
│   ├── layout.tsx                # Root layout with Redux provider
│   ├── page.tsx                  # Landing page
│   └── globals.css
├── components/
│   ├── auth/                     # Auth components
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── AuthGuard.tsx
│   ├── todo/                     # Todo components
│   │   ├── TodoForm.tsx
│   │   ├── TodoItem.tsx
│   │   ├── TodoList.tsx
│   │   └── TodoFilters.tsx
│   ├── common/                   # Common components
│   │   └── Navbar.tsx
│   └── ui/                       # shadcn/ui components
├── hooks/
│   ├── useAuth.ts               # Auth logic hook
│   └── useTodos.ts              # Todo operations hook
├── lib/
│   ├── api.ts                   # API client with interceptors
│   ├── constants.ts             # API endpoints and constants
│   ├── types.ts                 # Shared TypeScript types
│   └── utils.ts                 # Utility functions
├── store/
│   ├── store.ts                 # Redux store configuration
│   └── slices/
│       ├── authSlice.ts         # Auth state
│       ├── todoSlice.ts         # Todo state
│       └── uiSlice.ts           # UI state
├── .env.local
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs

server/                          # Express backend
├── src/
│   ├── config/
│   │   ├── database.ts          # MongoDB connection
│   │   └── env.ts               # Environment validation
│   ├── controllers/
│   │   ├── authController.ts    # Auth endpoints logic
│   │   └── todoController.ts    # Todo endpoints logic
│   ├── models/
│   │   ├── User.ts              # User schema
│   │   ├── Todo.ts              # Todo schema
│   │   └── index.ts
│   ├── routes/
│   │   ├── auth.ts              # Auth routes
│   │   ├── todos.ts             # Todo routes
│   │   └── index.ts
│   ├── middleware/
│   │   ├── auth.ts              # JWT verification
│   │   └── errorHandler.ts      # Error handling
│   ├── utils/
│   │   ├── jwt.ts               # JWT utilities
│   │   ├── password.ts          # Password hashing
│   │   └── responses.ts         # Response formatting
│   ├── types/
│   │   └── index.ts
│   └── index.ts                 # Express app entry point
├── .env
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

## Features

### Authentication
- **User Registration**: Create new accounts with email and password
- **User Login**: Secure login with JWT authentication
- **Token Refresh**: Automatic token refresh for expired access tokens
- **Logout**: Clear authentication state and tokens
- **Protected Routes**: Middleware-protected dashboard routes

### Todo Management
- **Create Todos**: Add new todos with title and description
- **Read Todos**: Fetch all user todos with SSR support
- **Update Todos**: Edit todo details
- **Delete Todos**: Remove todos
- **Toggle Completion**: Mark todos as done/pending
- **Filter & Sort**: Filter by status (all/completed/pending) and sort (newest/oldest/title)

### State Management
- **Redux Toolkit**: Centralized state management
- **Auth Slice**: User and token state
- **Todo Slice**: Todo list and filter state
- **UI Slice**: UI state (forms, notifications)

### UI/UX
- **Responsive Design**: Mobile-first approach
- **Dark Mode**: Built-in dark mode support
- **Toast Notifications**: User feedback with Sonner
- **Loading States**: Skeleton loaders for better UX
- **Error Handling**: Comprehensive error messages
- **Tailwind CSS**: Modern styling framework
- **shadcn/ui**: High-quality component library

## Technology Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Redux Toolkit** - State management
- **React Redux** - React bindings for Redux
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **next-themes** - Theme provider
- **Sonner** - Toast notifications
- **Zod** - Schema validation

### Backend
- **Express.js** - Web framework
- **Node.js** - Runtime
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **TypeScript** - Type safety
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Zod** - Schema validation
- **CORS** - Cross-origin support

## API Documentation

### Authentication Endpoints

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

Response: `{ user, accessToken, refreshToken }`

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

Response: `{ user, accessToken, refreshToken }`

#### Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "..."
}
```

Response: `{ accessToken }`

### Todo Endpoints

All endpoints require authentication header: `Authorization: Bearer <accessToken>`

#### Get All Todos
```http
GET /api/todos
```

#### Create Todo
```http
POST /api/todos
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread"
}
```

#### Update Todo
```http
PUT /api/todos/:id
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

#### Delete Todo
```http
DELETE /api/todos/:id
```

#### Toggle Todo
```http
PATCH /api/todos/:id/toggle
```

## State Management (Redux)

### Auth Slice
```typescript
{
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isLoading: boolean;
  error: string | null;
}
```

### Todo Slice
```typescript
{
  todos: Todo[];
  isLoading: boolean;
  error: string | null;
  filter: 'all' | 'completed' | 'pending';
  sort: 'newest' | 'oldest' | 'title';
}
```

### UI Slice
```typescript
{
  showTodoForm: boolean;
  notification: { message: string; type: 'success' | 'error' | 'info' } | null;
}
```

## Security Features

- **Password Hashing**: bcryptjs with 10 salt rounds
- **JWT Tokens**: Secure token-based authentication
- **Token Expiration**: 15 min access token, 7 days refresh token
- **CORS**: Configured for frontend origin only
- **Input Validation**: Zod schema validation
- **Protected Routes**: Middleware-protected API endpoints
- **Error Handling**: Safe error messages without sensitive data exposure

## Environment Variables

### Frontend `.env.local`
- `NEXT_PUBLIC_API_URL` - Backend API URL (default: `http://localhost:5000/api`)

### Backend `server/.env`
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for access tokens (min 8 characters)
- `JWT_REFRESH_SECRET` - Secret for refresh tokens (min 8 characters)
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 5000)
- `FRONTEND_URL` - Frontend URL for CORS

## Development

### Run Frontend
```bash
pnpm dev
```

### Run Backend
```bash
cd server
pnpm dev
```

### Build Frontend
```bash
pnpm build
pnpm start
```

### Build Backend
```bash
cd server
pnpm build
pnpm start
```

### Type Check
```bash
# Frontend
pnpm tsc --noEmit

# Backend
cd server
pnpm typecheck
```

## Deployment


## Database Schema

### User Model
- `_id`: ObjectId (auto-generated)
- `email`: String (unique, indexed)
- `password`: String (hashed)
- `name`: String
- `createdAt`: Date (auto-generated)
- `updatedAt`: Date (auto-generated)

### Todo Model
- `_id`: ObjectId (auto-generated)
- `userId`: ObjectId (reference to User, indexed)
- `title`: String (1-255 characters)
- `description`: String (0-1000 characters, optional)
- `completed`: Boolean (default: false)
- `createdAt`: Date (auto-generated)
- `updatedAt`: Date (auto-generated)

## Error Handling

All API responses follow this format:

Success:
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Success message"
}
```

Error:
```json
{
  "success": false,
  "error": "Error message"
}
```

HTTP Status Codes:
- 200: OK
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Server Error

## Performance Optimization

- **Server-Side Rendering**: Initial todo fetch with SSR
- **Client-Side Caching**: Redux state management
- **Optimistic Updates**: Immediate UI updates
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Next.js Image component

## Testing Tips

Use tools like Postman Client to test the API:

1. Register a new user at `POST /api/auth/register`
2. Login at `POST /api/auth/login`
3. Copy the `accessToken` from the response
4. Add `Authorization: Bearer <token>` header to todo requests
5. Test CRUD operations on `/api/todos`


## Author

Rohit Gupta- Full-stack JavaScript development
