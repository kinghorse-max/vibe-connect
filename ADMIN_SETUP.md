# Admin Dashboard Setup Guide

## Overview

The admin dashboard provides comprehensive platform management capabilities including user management, analytics, and system monitoring.

## Features

### ✅ Admin Dashboard Includes:

1. **Platform Analytics**
   - Total users, providers, and customers
   - Total posts, bookings, and reviews
   - Revenue tracking
   - User growth trends
   - Booking status breakdown
   - Category distribution

2. **User Management**
   - View all users with filters (customers/providers)
   - Search users by name or email
   - Verify/unverify users
   - Ban/unban users
   - Delete users and their data
   - Pagination support

3. **System Health**
   - Database connection status
   - Server uptime
   - System operational status

4. **Quick Actions**
   - Manage users
   - View posts
   - View bookings
   - Analytics overview

---

## Making a User an Admin

### Method 1: Using MongoDB Compass or MongoDB Shell

1. **Connect to your MongoDB database**

2. **Find the user you want to make admin:**
   ```javascript
   db.users.findOne({ email: "admin@example.com" })
   ```

3. **Update the user to admin:**
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { 
       $set: { 
         isAdmin: true,
         userType: "admin"
       } 
     }
   )
   ```

### Method 2: Using MongoDB Atlas Web Interface

1. Go to MongoDB Atlas dashboard
2. Click "Browse Collections"
3. Select your database > `users` collection
4. Find your user document
5. Click "Edit"
6. Set `isAdmin: true` and `userType: "admin"`
7. Click "Update"

### Method 3: During Registration (Manual DB Edit)

1. Register a new account through the website
2. Follow Method 1 or 2 to convert that user to admin

---

## Accessing the Admin Dashboard

### For Admin Users:

1. **Login** to your account
2. You'll see an **"Admin"** button in the top navigation bar
3. Click it to access the admin dashboard at `/admin`

### Admin Navigation:

- **Admin Dashboard** (`/admin`) - Overview and statistics
- **User Management** (`/admin/users`) - Manage all users
- **Posts Management** (`/admin/posts`) - View all posts
- **Bookings Management** (`/admin/bookings`) - View all bookings

---

## Admin API Endpoints

All admin endpoints require authentication and admin privileges:

### Dashboard & Analytics
- `GET /api/admin/stats` - Get platform statistics
- `GET /api/admin/health` - Get system health status

### User Management
- `GET /api/admin/users` - Get all users (with pagination and filters)
- `GET /api/admin/users/:id` - Get user details
- `PATCH /api/admin/users/:id/status` - Update user status (verify/ban)
- `DELETE /api/admin/users/:id` - Delete user

### Post Management
- `GET /api/admin/posts` - Get all posts
- `DELETE /api/admin/posts/:id` - Delete post

### Booking Management
- `GET /api/admin/bookings` - Get all bookings

---

## Security Notes

⚠️ **Important Security Considerations:**

1. **Protect Admin Credentials**: Never share admin login details
2. **Limited Admin Accounts**: Only create admin accounts for trusted individuals
3. **Audit Actions**: Consider logging admin actions in production
4. **HTTPS Required**: Always use HTTPS in production for admin access
5. **Strong Passwords**: Use strong passwords for admin accounts

---

## Quick Start Example

### Create Your First Admin User:

1. **Register a new account** at `http://localhost:3000/register`
   - Email: `admin@vibeconnect.com`
   - Name: `Admin User`
   - User Type: `User` (or Subject - doesn't matter, will be changed)

2. **Connect to MongoDB** and run:
   ```javascript
   use entertainment-platform
   
   db.users.updateOne(
     { email: "admin@vibeconnect.com" },
     { 
       $set: { 
         isAdmin: true,
         userType: "admin"
       } 
     }
   )
   ```

3. **Logout and login again** with the admin account

4. **You'll now see the "Admin" button** in the header

5. **Click "Admin"** to access your dashboard at `/admin`

---

## Troubleshooting

### Issue: Can't see Admin button after setting isAdmin

**Solution:**
- Logout and login again
- Clear browser cache
- Check MongoDB that `isAdmin: true` is set correctly

### Issue: "Access denied. Admin privileges required"

**Solution:**
- Verify in MongoDB that both `isAdmin: true` AND `userType: "admin"` are set
- Make sure you're logged in with the correct account

### Issue: Admin dashboard shows errors

**Solution:**
- Check that backend is running (`npm run dev` in backend folder)
- Check browser console for errors
- Verify MongoDB connection is working

---

## Future Enhancements

Consider adding these features for production:

- 📊 Advanced analytics with charts (Chart.js, Recharts)
- 📧 Email notifications for important events
- 🔒 Two-factor authentication for admin accounts
- 📝 Activity logs for admin actions
- 💰 Payment tracking and financial reports
- 🎨 Custom theming for admin panel
- 🔍 Advanced search and filtering
- 📱 Mobile-responsive admin interface

---

## Admin Dashboard Pages

### 1. Admin Dashboard (`/admin`)
- Overview statistics
- System health
- Quick actions
- Booking breakdown
- Category distribution

### 2. User Management (`/admin/users`)
- User list with avatars
- Filter by user type (All/Customers/Providers)
- Search functionality
- Verify/unverify users
- Ban/unban users
- Delete users
- Pagination

### 3. Additional Pages (You can create)
- Posts management
- Bookings management
- Reviews moderation
- Analytics with charts

---

## Support

For questions or issues with the admin dashboard:
1. Check MongoDB connection
2. Verify user has admin privileges
3. Check browser console for errors
4. Review backend logs for API errors

**Your admin dashboard is now ready to use!** 🎉
