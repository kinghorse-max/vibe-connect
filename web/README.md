# Entertainment Platform - Web Application

Modern React web application with Instagram-style dark + neon theme design.

## Features

### User Side
- **Home Feed** - Browse entertainment posts (DJs, clubs, wedding halls, etc.)
- **Search & Discover** - Find service providers by category and location
- **Booking System** - Book entertainment services with date/time selection
- **Real-time Chat** - Message service providers
- **Profile Management** - View and edit your profile
- **Notifications** - Stay updated with booking status

### Subject Side (Service Providers)
- **Dashboard** - Overview of bookings and stats
- **Create Posts** - Share your services with photos and pricing
- **Manage Bookings** - Accept/reject booking requests
- **Chat** - Communicate with clients
- **Availability** - Toggle online/offline status

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Navigation
- **Tailwind CSS** - Styling with custom dark + neon theme
- **Zustand** - State management
- **Axios** - API requests
- **React Hook Form** - Form handling
- **Framer Motion** - Animations
- **Socket.io Client** - Real-time features

## Design System

### Colors
- **Background**: Deep Black (#0D0D0D)
- **Cards**: Dark Gray (#1C1C1E)
- **Accent**: Neon Purple (#8B5CF6) to Pink (#FF2E63) gradient

### Typography
- **Headings**: Poppins SemiBold
- **Body**: Inter Regular

### Components
- Rounded cards with hover effects
- Gradient buttons with glow shadows
- Dark inputs with purple focus states
- Bottom navigation (Instagram-style)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

Build files will be in the `dist/` directory.

## Project Structure

```
web/
├── src/
│   ├── components/     # Reusable components
│   │   └── Layout.jsx  # Main layout with navigation
│   ├── pages/          # Route pages
│   │   ├── SplashScreen.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Home.jsx
│   │   ├── Search.jsx
│   │   ├── Profile.jsx
│   │   ├── SubjectProfile.jsx
│   │   ├── BookingPage.jsx
│   │   ├── Messages.jsx
│   │   ├── Notifications.jsx
│   │   ├── Dashboard.jsx        # Subject only
│   │   ├── CreatePost.jsx       # Subject only
│   │   └── ManageBookings.jsx   # Subject only
│   ├── store/          # State management
│   │   └── authStore.js
│   ├── lib/            # Utilities
│   │   └── api.js      # API client
│   ├── App.jsx         # Routes
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Available Routes

### Public Routes
- `/splash` - Splash screen
- `/login` - Login page
- `/register` - Registration page

### User Routes (Protected)
- `/` - Home feed
- `/search` - Search & explore
- `/subject/:id` - Subject profile
- `/book/:id` - Booking page
- `/messages` - Chat
- `/notifications` - Notifications
- `/profile` - User profile

### Subject Routes (Protected)
- `/dashboard` - Dashboard
- `/create-post` - Create new post
- `/manage-bookings` - Manage booking requests
- All user routes also available

## API Integration

The app connects to the backend API for:
- Authentication (login/register)
- Posts (create, read, update, delete)
- Bookings (create, manage, update)
- Messages (send, receive, real-time chat)
- Reviews (create, read)
- User management

Make sure the backend server is running on `http://localhost:5000`

## Customization

### Theme Colors

Edit `tailwind.config.js` to change theme colors:

```js
colors: {
  'neon-purple': '#8B5CF6',  // Your primary color
  'neon-pink': '#FF2E63',    // Your secondary color
}
```

### Fonts

Update Google Fonts in `index.html` and `tailwind.config.js`

## Troubleshooting

**Issue**: API requests fail
- **Solution**: Ensure backend is running and VITE_API_URL is correct

**Issue**: Styles not loading
- **Solution**: Run `npm install` and restart dev server

**Issue**: Authentication not working
- **Solution**: Clear browser localStorage and try again

## Next Steps

1. Connect to real backend API
2. Implement image upload with Cloudinary
3. Add Socket.io for real-time notifications
4. Implement payment gateway
5. Add more filters and search options
6. Optimize for mobile devices
7. Add PWA support

## License

MIT
