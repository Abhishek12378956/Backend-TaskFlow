# TaskFlow Backend

A robust Node.js/Express backend API for the TaskFlow real-time task management application with MongoDB and Socket.IO integration.

##  Features

- **RESTful API** - Clean and organized REST endpoints
- **Real-time Updates** - Socket.IO for live collaboration
- **Authentication** - JWT-based secure authentication
- **Database** - MongoDB with Mongoose ODM
- **TypeScript** - Full TypeScript support for type safety
- **Service Layer Architecture** - Separation of concerns with controllers and services
- **Error Handling** - Centralized error handling with custom AppError utility

##  Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (v5.0 or higher) - Running locally or MongoDB Atlas account

##  Installation

1. **Navigate to the backend directory:**
   ```bash
   cd task-board/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

4. **Configure your `.env` file:**
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # MongoDB Connection
   MONGODB_URI=mongodb://localhost:27017/taskflow
   # For MongoDB Atlas, use:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskflow

   # JWT Secret (IMPORTANT: Change this to a secure random string)
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

   # CORS Configuration
   CORS_ORIGIN=http://localhost:5173
   ```

##  Running the Application

### Development Mode
```bash
npm run dev
```
The server will start on `http://localhost:5000` with auto-reload enabled.

### Production Build
```bash
# Build TypeScript to JavaScript
npm run build

# Start production server
npm start
```

##  Project Structure

```
backend/
├── src/
│   ├── config/          # Configuration files
│   │   ├── database.ts  # MongoDB connection setup
│   │   └── socket.ts    # Socket.IO configuration
│   ├── controllers/     # Request handlers
│   │   ├── authController.ts
│   │   ├── boardController.ts
│   │   ├── cardController.ts
│   │   └── listController.ts
│   ├── middleware/      # Custom middleware
│   │   ├── auth.ts      # JWT authentication middleware
│   │   └── errorHandler.ts
│   ├── models/          # Mongoose schemas
│   │   ├── User.ts
│   │   ├── Board.ts
│   │   ├── List.ts
│   │   └── Card.ts
│   ├── routes/          # API routes
│   │   ├── authRoutes.ts
│   │   ├── boardRoutes.ts
│   │   ├── cardRoutes.ts
│   │   └── listRoutes.ts
│   ├── services/        # Business logic layer
│   │   ├── authService.ts
│   │   ├── boardService.ts
│   │   ├── cardService.ts
│   │   └── listService.ts
│   ├── utils/           # Utility functions
│   │   └── AppError.ts  # Custom error class
│   └── server.ts        # Application entry point
├── .env.example         # Environment variables template
├── package.json
├── tsconfig.json
└── README.md
```

##  API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Boards
- `GET /api/boards` - Get all boards for current user (protected)
- `POST /api/boards` - Create a new board (protected)
- `GET /api/boards/:id` - Get a specific board (protected)
- `PUT /api/boards/:id` - Update a board (protected)
- `DELETE /api/boards/:id` - Delete a board (protected)

### Lists
- `POST /api/lists` - Create a new list (protected)
- `PUT /api/lists/:id` - Update a list (protected)
- `DELETE /api/lists/:id` - Delete a list (protected)
- `PUT /api/lists/:id/reorder` - Reorder lists (protected)

### Cards
- `POST /api/cards` - Create a new card (protected)
- `PUT /api/cards/:id` - Update a card (protected)
- `DELETE /api/cards/:id` - Delete a card (protected)
- `PUT /api/cards/:id/move` - Move card between lists (protected)

##  Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

##  Socket.IO Events

### Client → Server
- `join-board` - Join a board room for real-time updates
- `leave-board` - Leave a board room

### Server → Client
- `board-updated` - Board data has changed
- `list-created` - New list created
- `list-updated` - List updated
- `list-deleted` - List deleted
- `card-created` - New card created
- `card-updated` - Card updated
- `card-deleted` - Card deleted
- `card-moved` - Card moved between lists

## Database Models

### User
- `name` - User's full name
- `email` - Unique email address
- `password` - Hashed password (bcrypt)

### Board
- `title` - Board title
- `description` - Board description
- `owner` - Reference to User
- `members` - Array of User references
- `lists` - Array of List references

### List
- `title` - List title
- `board` - Reference to Board
- `position` - Order position
- `cards` - Array of Card references

### Card
- `title` - Card title
- `description` - Card description
- `list` - Reference to List
- `position` - Order position
- `assignedTo` - Array of User references
- `dueDate` - Optional due date
- `labels` - Array of label strings

##  Testing

To verify the backend is working correctly:

1. **Check MongoDB connection:**
   ```bash
   node check-users.js
   ```

2. **Test API endpoints** using tools like:
   - Postman
   - Thunder Client (VS Code extension)
   - cURL

##  Error Handling

The application uses a centralized error handling approach:

- Custom `AppError` class for operational errors
- Global error handler middleware
- Proper HTTP status codes
- Detailed error messages in development mode

##  Development Tools

- **TypeScript** - Static type checking
- **ts-node-dev** - Development server with auto-reload
- **ESLint** - Code linting (optional)
- **Prettier** - Code formatting (optional)

##  Environment Variables Reference

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port number | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/taskflow` |
| `JWT_SECRET` | Secret key for JWT signing | Required |
| `CORS_ORIGIN` | Allowed CORS origin | `http://localhost:5173` |

##  Security Best Practices

-  Passwords are hashed using bcrypt
-  JWT tokens for stateless authentication
-  CORS configured for specific origins
-  Environment variables for sensitive data
-  Input validation and sanitization
-  **Remember to change `JWT_SECRET` in production!**

##  Dependencies

### Production
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `socket.io` - Real-time communication
- `cors` - CORS middleware
- `dotenv` - Environment variables

### Development
- `typescript` - TypeScript compiler
- `ts-node-dev` - TypeScript development server
- `@types/*` - TypeScript type definitions

##  Contributing

1. Follow the existing code structure
2. Use TypeScript for all new files
3. Add proper error handling
4. Update this README for new features

##  License

ISC

##  Author

TaskFlow Backend API

---

**Need help?** Check the logs in the console for detailed error messages during development.
