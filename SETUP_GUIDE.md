# Entertainment Platform - Complete Setup Guide

This guide will help you set up and run the entire Entertainment Platform (backend, web, and mobile apps).

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5 or higher) - [Download](https://www.mongodb.com/try/download/community) or use MongoDB Atlas (cloud)
- **Git** - [Download](https://git-scm.com/)

### Optional (for mobile development)
- **React Native CLI** - For mobile app
- **Android Studio** - For Android development
- **Xcode** - For iOS development (Mac only)

---

## Step 1: Clone or Navigate to Project

```bash
cd C:\Users\hp\Desktop\entertainment-platform
```

---

## Step 2: Backend Setup

### 2.1 Install Backend Dependencies

```bash
cd backend
npm install
```

### 2.2 Setup MongoDB

**Option A: Local MongoDB**
1. Install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - Or run: `mongod` in a terminal

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Create free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a cluster
3. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

### 2.3 Configure Environment Variables

```bash
# In the backend folder, copy the example env file
cp .env.example .env
```

Edit `.env` file with your actual values:

```env
PORT=5000
NODE_ENV=development

# If using local MongoDB
MONGODB_URI=mongodb://localhost:27017/entertainment-platform

# If using MongoDB Atlas (cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/entertainment-platform

JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=30d

# Optional: Cloudinary (for image uploads in production)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

CLIENT_URL=http://localhost:3000
```

### 2.4 Start Backend Server

```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected
🚀 Server running on port 5000
```

Test the API by visiting: `http://localhost:5000/api/health`

---

## Step 3: Web Application Setup

Open a **new terminal** (keep backend running).

### 3.1 Install Web Dependencies

```bash
cd C:\Users\hp\Desktop\entertainment-platform\web
npm install
```

### 3.2 Configure Environment Variables

```bash
# In the web folder
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3.3 Start Web Application

```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

---

## Step 4: Test the Application

### 4.1 Register Users

1. Open `http://localhost:3000`
2. Click "Sign up"
3. Create a **User** account (for booking entertainment)
4. Create a **Provider** account (for offering services)

### 4.2 Test User Flow
- Login as User
- Browse entertainment posts
- Search for DJs, clubs, etc.
- Book a service
- Send messages

### 4.3 Test Subject (Provider) Flow
- Login as Provider/Subject
- Go to Dashboard
- Create a new post
- View booking requests
- Accept/reject bookings
- Chat with customers

---

## Project Structure

```
entertainment-platform/
├── backend/                 # Node.js + Express API
│   ├── controllers/        # Business logic
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Auth & validation
│   ├── server.js          # Entry point
│   └── package.json
│
├── web/                    # React Web App
│   ├── src/
│   │   ├── pages/         # Route components
│   │   ├── components/    # Reusable components
│   │   ├── store/         # State management
│   │   ├── lib/           # API client
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## Common Issues & Solutions

### Issue: MongoDB Connection Failed

**Solution:**
- Check if MongoDB is running: `mongod --version`
- Verify connection string in `.env`
- For Atlas: Check if your IP is whitelisted

### Issue: Port Already in Use

**Solution:**
```bash
# Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# Or use different port in backend/.env
PORT=5001
```

### Issue: API Requests Fail from Web App

**Solution:**
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in `web/.env`
- Check browser console for CORS errors

### Issue: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

## Development Workflow

### Running Both Apps Simultaneously

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Web:**
```bash
cd web
npm run dev
```

### Making Changes

- **Backend changes**: Server auto-restarts (nodemon)
- **Web changes**: Browser auto-refreshes (Vite HMR)

---

## Next Steps

### 1. Add Real Image Uploads
- Sign up for [Cloudinary](https://cloudinary.com/) (free)
- Add credentials to backend `.env`
- Implement image upload in CreatePost component

### 2. Deploy to Production
- **Backend**: Deploy to Heroku, Railway, or Render
- **Web**: Deploy to Netlify, Vercel, or GitHub Pages
- **Database**: Use MongoDB Atlas

### 3. Add Payment Integration
- Integrate M-Pesa, Stripe, or PayPal
- Add payment endpoints in backend
- Create payment flow in web app

### 4. Build Mobile App
- See mobile app setup guide
- Use same backend API
- Build with React Native

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create post (subject only)
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/user` - Get user bookings
- `GET /api/bookings/subject` - Get subject bookings
- `PUT /api/bookings/:id/status` - Update status

### Messages
- `POST /api/messages` - Send message
- `GET /api/messages/chats` - Get chat list
- `GET /api/messages/:chatId` - Get messages

---

## Support

For questions or issues:
1. Check this guide
2. Review README files in each folder
3. Check browser/terminal console for errors
4. Search for similar issues online

---

## License

MIT License - Feel free to use this project for learning or commercial purposes.
