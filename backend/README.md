# Entertainment Platform Backend

Node.js + Express API with MongoDB for the Entertainment Platform.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
- MongoDB connection string
- JWT secret key
- Cloudinary credentials (for image uploads)

### 3. Install MongoDB

**Windows:**
Download and install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)

Or use MongoDB Atlas (cloud database):
1. Create account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a cluster
3. Get connection string and add to `.env`

### 4. Run the Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user/subject
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Change password

### Users
- `GET /api/users` - Get all users (with filters)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users/:id/favorite` - Toggle favorite
- `POST /api/users/:id/follow` - Toggle follow

### Subjects (Service Providers)
- `GET /api/subjects` - Get all subjects
- `GET /api/subjects/:id` - Get subject profile with posts/reviews
- `PUT /api/subjects/availability` - Update availability

### Posts
- `POST /api/posts` - Create post (subject only)
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Toggle like

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/user` - Get user's bookings
- `GET /api/bookings/subject` - Get subject's bookings
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id/status` - Update booking status
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews` - Get reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `POST /api/reviews/:id/response` - Add response (subject only)

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages/chats` - Get chat list
- `GET /api/messages/:chatId` - Get messages
- `PUT /api/messages/:chatId/read` - Mark as read

## Models

- **User** - Both regular users and service providers (subjects)
- **Booking** - Event bookings
- **Post** - Service offerings
- **Review** - Ratings and reviews
- **Message** - Chat messages

## Real-time Features

Socket.io is used for:
- Real-time chat
- Live booking notifications
- Typing indicators

## Testing

Test the API using Postman or similar tools.

Health check endpoint: `GET /api/health`
