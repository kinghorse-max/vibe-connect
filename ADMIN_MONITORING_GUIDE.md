# Admin Real-Time Monitoring Guide

## 📊 Overview

Your admin dashboard now includes comprehensive real-time monitoring capabilities to track user activity, logins, posts, bookings, and more!

---

## 🎯 Features

### **1. Real-Time Activity Monitor**
- Live feed of all platform activities
- Auto-refresh every 10 seconds
- Filter by activity type
- See who did what and when

### **2. Online User Tracking**
- See who's currently online (active in last 5 minutes)
- Track users active in last 24 hours
- Auto-refresh every 30 seconds
- User avatars and status

### **3. Activity Types Tracked**
- ✅ User logins
- ✅ User registrations
- ✅ Posts created/deleted
- ✅ Bookings created/updated
- ✅ Reviews created
- ✅ Messages sent
- ✅ Profile updates
- ✅ User verifications/bans

### **4. Live Statistics**
- **Online Now**: Users active in last 5 minutes
- **Active (24h)**: Users active in last 24 hours
- **Today's Activities**: Total actions today
- **Recent Logins**: Latest user logins

---

## 🚀 How to Access

### **Main Admin Dashboard** (`/admin`)
- Shows online users (last 8)
- Platform overview stats
- Quick access to activity monitor

### **Activity Monitor** (`/admin/activity`)
- Full activity feed with pagination
- Real-time updates (auto-refresh)
- Filter by activity type
- See all online users

### **User Management** (`/admin/users`)
- Manage all users
- Verify/ban users
- Delete users

---

## 📱 What You Can See

### **Activity Feed Shows:**

1. **User Action** - What happened
2. **User Info** - Who did it (with avatar)
3. **Activity Type** - Login, post, booking, etc.
4. **Time Ago** - When it happened (e.g., "2m ago")
5. **Color Coding**:
   - 🟢 Green = Logins, verifications
   - 🔵 Blue = Registrations
   - 🟣 Purple = Posts
   - 🟡 Yellow = Bookings
   - 🟠 Orange = Reviews
   - 🔴 Red = Bans, deletions

### **Online Users Shows:**
- User avatar
- User name
- User type (Customer/Provider)
- Last active time

### **Activity Stats:**
- Count of online users (green pulsing dot)
- Active users in 24h
- Total activities today
- Recent logins with user details

---

## 🎨 Features in Detail

### **Auto-Refresh**
The activity monitor automatically refreshes every 10 seconds to show the latest activities. You can:
- Toggle auto-refresh ON/OFF
- Manually refresh at any time

### **Activity Filters**
Filter the activity feed by:
- **All** - Show everything
- **Login** - Only user logins
- **Register** - Only new registrations
- **Post Created** - Only new posts
- **Booking Created** - Only new bookings
- **Message Sent** - Only messages

### **Real-Time Online Status**
Users are considered "online" if they:
- Logged in
- Performed any action in last 5 minutes
- Their `lastActive` timestamp is recent

---

## 🔧 Technical Details

### **Database Models**

#### **Activity Model** (New)
```javascript
{
  user: ObjectId,           // Reference to User
  type: String,             // Activity type
  description: String,      // Human-readable description
  metadata: Mixed,          // Additional data
  ipAddress: String,        // User's IP
  userAgent: String,        // Browser info
  createdAt: Date          // When it happened
}
```

#### **User Model** (Updated)
```javascript
{
  // ... existing fields ...
  lastLogin: Date,          // Last login time
  lastActive: Date,         // Last activity time
  isOnline: Boolean         // Currently online
}
```

### **API Endpoints**

#### **Get Online Users**
```
GET /api/admin/online-users
Response: { count, users }
```

#### **Get Recent Activities**
```
GET /api/admin/activities?page=1&limit=50&type=all
Response: { activities, pagination }
```

#### **Get Activity Stats**
```
GET /api/admin/activity-stats
Response: { 
  todayActivities,
  activeUsers,
  onlineNow,
  activityByType,
  recentLogins
}
```

---

## 📊 What Gets Logged

### **Automatically Tracked:**

| Action | Description | Metadata |
|--------|-------------|----------|
| **register** | User creates account | userType, location |
| **login** | User logs in | IP, browser |
| **post_created** | New post published | postId, category |
| **post_deleted** | Post removed | postId, reason |
| **booking_created** | New booking made | bookingId, subject |
| **booking_updated** | Booking status changed | status, bookingId |
| **review_created** | New review posted | rating, subjectId |
| **message_sent** | Message sent | receiverId |
| **profile_updated** | Profile modified | fields changed |
| **user_verified** | User verified by admin | userId |
| **user_banned** | User banned by admin | userId, reason |

---

## 🎯 Use Cases

### **1. Monitor Active Users**
```
- See who's currently using your platform
- Track peak usage times
- Identify your most active users
```

### **2. Track Registrations**
```
- See new signups in real-time
- Monitor registration patterns
- Welcome new users
```

### **3. Content Moderation**
```
- See new posts as they're created
- Monitor booking activity
- Track user behavior
```

### **4. Security Monitoring**
```
- Track login patterns
- See IP addresses and browsers
- Identify suspicious activity
```

### **5. Platform Health**
```
- Monitor overall activity levels
- Track engagement metrics
- See platform usage trends
```

---

## ⚡ Performance

### **Optimized Queries**
- Indexed database fields for fast queries
- Pagination to limit data transfer
- Efficient aggregation pipelines

### **Auto-Refresh Intervals**
- **Activity Feed**: 10 seconds (can be toggled off)
- **Online Users**: 30 seconds
- **Dashboard Stats**: Manual refresh

### **Data Limits**
- Activity feed: 50 items per page
- Online users: 10 displayed (all tracked)
- Recent logins: 10 latest

---

## 🔐 Security & Privacy

### **Who Can Access**
- Only users with `isAdmin: true` or `userType: 'admin'`
- All admin routes protected by `adminAuth` middleware

### **What's Logged**
- User actions and timestamps
- IP addresses (for security)
- Browser information
- NO passwords or sensitive data

### **Data Retention**
- Activity logs stored indefinitely
- Can add cleanup jobs to remove old activities
- User activity data cleared on account deletion

---

## 📈 Future Enhancements

Consider adding:
- 📊 **Charts & Graphs** - Visual activity trends
- 📧 **Email Alerts** - Notify admin of important events
- 🔔 **Push Notifications** - Real-time admin alerts
- 📁 **Export Data** - Download activity logs as CSV
- 🔍 **Advanced Search** - Search activities by user, date, type
- 🎯 **User Analytics** - Detailed per-user activity
- 📱 **Mobile Admin App** - Monitor on the go

---

## 🚀 Quick Start

### **Step 1: Access Admin Dashboard**
```
1. Login as admin user
2. Click "Admin" button in header
3. Navigate to /admin
```

### **Step 2: View Online Users**
```
- Scroll down to "Online Now" section
- See currently active users
- Updates every 30 seconds
```

### **Step 3: Monitor Activity**
```
1. Click "Activity Monitor" or "View All Activity"
2. Navigate to /admin/activity
3. See live feed of all activities
4. Filter by type if needed
```

### **Step 4: Track Specific Users**
```
1. Go to User Management (/admin/users)
2. Click on a user
3. See their activity history
```

---

## 💡 Tips & Tricks

### **Best Practices**
- ✅ Check activity feed daily
- ✅ Monitor registration patterns
- ✅ Track unusual behavior
- ✅ Use filters to focus on specific events
- ✅ Note peak usage times

### **Keyboard Shortcuts**
- Press refresh button for instant update
- Toggle auto-refresh to save bandwidth
- Use browser back button to return to dashboard

### **Mobile Access**
- Activity monitor is fully responsive
- Works on phones and tablets
- Auto-refresh works on mobile too

---

## 🆘 Troubleshooting

### **Issue: No activities showing**
**Solution**: 
- Users must perform actions to create activities
- Try logging in/out to generate activity
- Check MongoDB for Activity collection

### **Issue: Online users not updating**
**Solution**:
- Auto-refresh must be enabled
- Users must be active (performing actions)
- Check backend console for errors

### **Issue: Activity feed not refreshing**
**Solution**:
- Check "Auto-Refresh" is ON
- Manually click refresh button
- Check browser console for errors

---

## 📞 Summary

Your admin dashboard now has:
- ✅ Real-time activity monitoring
- ✅ Online user tracking
- ✅ Live statistics and metrics
- ✅ Activity filtering and search
- ✅ Auto-refresh capabilities
- ✅ Beautiful, responsive UI

**You can now monitor everything happening on your platform in real-time!** 🎉

---

**Access URLs:**
- Admin Dashboard: `http://localhost:3000/admin`
- Activity Monitor: `http://localhost:3000/admin/activity`
- User Management: `http://localhost:3000/admin/users`
