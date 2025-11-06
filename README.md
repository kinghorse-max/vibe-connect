# Entertainment Platform

A two-sided marketplace connecting people with entertainment services (DJs, Wedding Halls, Dancers, Clubs, and Bars).

## Project Structure

```
entertainment-platform/
├── backend/              # Node.js + Express API
├── web/                  # React Web Application
├── mobile/               # React Native Mobile App
└── shared/               # Shared utilities and types
```

## Features

### User Side
- Browse and discover entertainment services
- Search by category (DJs, Clubs, Wedding Halls, Dancers, Bars)
- Book services with date/time selection
- Real-time chat with service providers
- Review and rate services
- Booking history

### Subject Side (Service Providers)
- Dashboard with booking overview
- Post services with photos/videos
- Manage booking requests (accept/reject)
- Real-time chat with clients
- View reviews and ratings
- Availability management

## Tech Stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- Socket.io (real-time chat)
- JWT Authentication
- Multer (file uploads)

### Web Frontend
- React 18
- TailwindCSS
- React Router
- Axios
- Socket.io-client

### Mobile
- React Native
- React Navigation
- Native Base / React Native Paper

## Design System

- **Theme**: Dark mode with neon accents
- **Colors**: Deep Black (#0D0D0D), Neon Purple (#8B5CF6), Vibrant Pink (#FF2E63)
- **Fonts**: Poppins (headings), Inter (body text)
- **Style**: Instagram-inspired UI with cards and smooth animations

## Getting Started

See individual README files in each directory for setup instructions.

## Development

1. Start backend: `cd backend && npm run dev`
2. Start web app: `cd web && npm start`
3. Start mobile: `cd mobile && npm start`
