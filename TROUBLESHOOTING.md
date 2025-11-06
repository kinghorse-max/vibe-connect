# Registration Issue Troubleshooting

## Common Issues & Solutions

### Issue: "Registration failed" error

#### Possible Causes:

1. **Backend not running**
   - Make sure backend is running on port 5000
   - Check: `http://localhost:5000/api/health`
   
2. **MongoDB not connected**
   - Check backend console for "✅ MongoDB Connected"
   - If not connected, check your `.env` file
   
3. **Validation errors**
   - Name is required
   - Email must be valid
   - Password must be at least 6 characters
   - User type must be selected (User or Provider)
   - If Provider: Subject type must be selected

4. **Email already exists**
   - Try using a different email
   - The email might already be registered in the database

---

## How to Check & Fix

### Step 1: Check Backend Console

Look at your backend terminal for any error messages. You should see:
```
🚀 Server running on port 5000
✅ MongoDB Connected
```

### Step 2: Open Browser Console

1. Press F12 to open Developer Tools
2. Go to "Console" tab
3. Try to register again
4. Look for error messages (red text)

The error will show you exactly what's wrong.

### Step 3: Check API Connection

Open your browser and visit:
- `http://localhost:5000/api/health`

You should see:
```json
{
  "status": "OK",
  "message": "Entertainment Platform API is running"
}
```

If you see an error or can't connect, the backend is not running.

### Step 4: Check MongoDB

In your backend terminal, you should see:
```
✅ MongoDB Connected
```

If you see:
```
❌ MongoDB Connection Error
```

Fix your MongoDB connection:
1. If using local MongoDB, make sure MongoDB is running
2. If using MongoDB Atlas, check your `.env` file connection string

### Step 5: Test Registration with These Details

Try registering with:
- **Name**: Test User
- **Email**: `test@example.com` (use a unique email)
- **Password**: `password123` (at least 6 characters)
- **User Type**: User (Customer)

### Step 6: Check for Specific Errors

If you see these in the console:

**"Invalid user type"**
- Make sure you selected either "User" or "Provider"

**"Email already registered"**
- This email is already in the database
- Try a different email or use the login page

**"Password must be at least 6 characters"**
- Your password is too short
- Use at least 6 characters

**"Subject type is required for service providers"**
- You selected "Provider" but didn't choose a service type (DJ, Club, etc.)

**"Network Error" or "ERR_CONNECTION_REFUSED"**
- Backend is not running
- Start backend with: `cd backend && npm run dev`

---

## Quick Fix Checklist

✅ Backend is running (`npm run dev` in backend folder)  
✅ MongoDB is connected (check backend console)  
✅ Frontend is running (`npm run dev` in web folder)  
✅ Using a unique email address  
✅ Password is at least 6 characters  
✅ User type is selected  
✅ If Provider, service type is selected  

---

## Still Not Working?

### Check Your `.env` Files:

**Backend `.env`:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/entertainment-platform
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

**Web `.env`:**
```env
VITE_API_URL=http://localhost:5000/api
```

### Restart Everything:

```bash
# Stop all node processes
# In PowerShell:
Stop-Process -Name node -Force

# Restart Backend
cd backend
npm run dev

# In a new terminal, restart Frontend
cd web
npm run dev
```

---

## Get Detailed Error Info

To see exactly what's wrong, check the browser console:

1. Open the registration page
2. Press **F12** (or right-click > Inspect)
3. Click the **Console** tab
4. Try to register
5. Look for red error messages
6. Share this error message if you need help

The error message will tell you exactly what's wrong!
