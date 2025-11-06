# Entertainment Platform - Quick Start ⚡

Get your entertainment platform running in 5 minutes!

## Prerequisites

- Node.js installed
- MongoDB installed (or use MongoDB Atlas cloud)

---

## 🚀 Quick Setup

### 1. Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your MongoDB connection
# For local MongoDB, use: MONGODB_URI=mongodb://localhost:27017/entertainment-platform
# For MongoDB Atlas, use your connection string

# Start backend
npm run dev
```

✅ Backend should be running on `http://localhost:5000`

---

### 2. Web App Setup (2 minutes)

Open a **new terminal**:

```bash
# Navigate to web app
cd web

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start web app
npm run dev
```

✅ Web app should open at `http://localhost:3000`

---

### 3. Create Your First Account (1 minute)

1. Open `http://localhost:3000`
2. Click "Sign up"
3. Choose account type:
   - **User** - To book entertainment
   - **Provider** - To offer entertainment services
4. Fill in details and register

---

## 🎯 What to Do Next

### As a User:
- Browse entertainment posts
- Search for DJs, clubs, wedding halls
- Book a service
- Chat with providers

### As a Provider (Subject):
- Go to Dashboard
- Create your first post
- Set your pricing
- Manage booking requests

---

## 📱 Default Ports

- **Backend API**: http://localhost:5000
- **Web App**: http://localhost:3000
- **MongoDB**: mongodb://localhost:27017

---

## 🐛 Common Issues

### Backend won't start?
```bash
# Make sure MongoDB is running
mongod --version

# Check if port 5000 is available
netstat -ano | findstr :5000
```

### Can't connect to MongoDB?
```bash
# Local MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/entertainment-platform

# Or use MongoDB Atlas (cloud)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/entertainment-platform
```

### Web app can't reach backend?
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in `web/.env`

---

## 🎨 Design Theme

Your app features a stunning **dark + neon** theme:
- Deep black background (#0D0D0D)
- Neon purple to pink gradients
- Instagram-style UI
- Smooth animations

---

## 📚 Full Documentation

For detailed setup and deployment:
- **Setup Guide**: See `SETUP_GUIDE.md`
- **Deployment**: See `DEPLOYMENT_GUIDE.md`
- **Backend API**: See `backend/README.md`
- **Web App**: See `web/README.md`
- **Mobile App**: See `mobile/README.md`

---

## 🎉 You're All Set!

Your entertainment platform is now running locally. Start exploring and customizing!

**Need help?** Check the full documentation or create an issue.

**Want to deploy?** See `DEPLOYMENT_GUIDE.md` for production deployment.

---

## Project Structure

```
entertainment-platform/
├── backend/           # Node.js + Express API
├── web/              # React Web Application
├── mobile/           # React Native Mobile App (setup guide)
├── SETUP_GUIDE.md    # Detailed setup instructions
├── DEPLOYMENT_GUIDE.md  # Production deployment
└── QUICK_START.md    # This file
```

Happy coding! 🚀
