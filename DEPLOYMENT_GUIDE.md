# Entertainment Platform - Deployment Guide

Guide to deploy your Entertainment Platform to production.

## Overview

We'll deploy:
1. **Backend** → Railway/Render (Free tier available)
2. **Database** → MongoDB Atlas (Free tier available)
3. **Web App** → Netlify/Vercel (Free tier available)
4. **Images** → Cloudinary (Free tier available)

---

## Step 1: Setup MongoDB Atlas (Database)

### 1.1 Create Account
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Sign up for free account
3. Create a free cluster (M0 Sandbox)

### 1.2 Configure Database
1. **Database Access**: Create database user with password
2. **Network Access**: Add `0.0.0.0/0` (allow all IPs) or your backend IPs
3. **Get Connection String**: 
   - Click "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password

Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/entertainment-platform`

---

## Step 2: Setup Cloudinary (Image Storage)

### 2.1 Create Account
1. Go to [cloudinary.com](https://cloudinary.com/)
2. Sign up for free account (25GB storage, 25GB bandwidth/month)

### 2.2 Get Credentials
1. Go to Dashboard
2. Copy:
   - Cloud Name
   - API Key
   - API Secret

---

## Step 3: Deploy Backend to Railway

### 3.1 Prepare Backend
1. Make sure `backend/package.json` has start script:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

2. Create `backend/.gitignore`:
```
node_modules/
.env
.DS_Store
```

### 3.2 Deploy to Railway

1. Go to [railway.app](https://railway.app/)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Select `backend` folder

### 3.3 Set Environment Variables

In Railway dashboard, go to Variables:

```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/entertainment-platform
JWT_SECRET=your-super-secret-jwt-key-change-this-12345678
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=https://your-app-name.netlify.app
```

### 3.4 Get Backend URL

Railway will generate a URL like: `https://your-app.railway.app`

---

## Step 4: Deploy Web App to Netlify

### 4.1 Prepare Web App

1. Update `web/.env`:
```
VITE_API_URL=https://your-backend.railway.app/api
```

2. Build the app locally to test:
```bash
cd web
npm run build
```

### 4.2 Deploy to Netlify

**Option A: Drag & Drop**
1. Go to [netlify.com](https://www.netlify.com/)
2. Sign up for free
3. Drag the `dist` folder to Netlify

**Option B: GitHub (Recommended)**
1. Push code to GitHub
2. Go to Netlify → "New site from Git"
3. Connect GitHub → Select repository
4. Build settings:
   - **Base directory**: `web`
   - **Build command**: `npm run build`
   - **Publish directory**: `web/dist`

### 4.3 Set Environment Variables

In Netlify dashboard → Site settings → Environment variables:

```
VITE_API_URL=https://your-backend.railway.app/api
```

### 4.4 Get Web App URL

Netlify will generate URL like: `https://your-app-name.netlify.app`

Update `CLIENT_URL` in Railway backend environment variables with this URL.

---

## Step 5: Update CORS

Make sure backend `server.js` has correct CORS:

```javascript
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
```

---

## Step 6: Test Production App

1. Visit your Netlify URL
2. Register a new account
3. Test all features:
   - Login/Register
   - Browse posts
   - Create booking
   - Send messages
   - Subject dashboard (if you're a provider)

---

## Alternative Deployment Options

### Backend Alternatives
- **Render** ([render.com](https://render.com/)) - Similar to Railway
- **Heroku** ([heroku.com](https://heroku.com/)) - Free tier discontinued, paid plans available
- **AWS EC2** - More control, requires more setup
- **DigitalOcean** - VPS hosting

### Frontend Alternatives
- **Vercel** ([vercel.com](https://vercel.com/)) - Great for React apps
- **GitHub Pages** - Free, but requires configuration for SPA
- **AWS S3 + CloudFront** - Professional setup

---

## Custom Domain (Optional)

### For Backend (Railway)
1. Buy domain from Namecheap, GoDaddy, etc.
2. In Railway: Settings → Domains → Add custom domain
3. Update DNS records as instructed

### For Frontend (Netlify)
1. In Netlify: Domain settings → Add custom domain
2. Update DNS records:
   - CNAME record: `www` → `your-app.netlify.app`
   - A record: `@` → Netlify IP

---

## Environment Variables Summary

### Backend (.env)
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-secret-key
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx
CLIENT_URL=https://your-frontend.netlify.app
```

### Web (.env)
```env
VITE_API_URL=https://your-backend.railway.app/api
```

---

## Monitoring & Maintenance

### Railway Monitoring
- View logs in Railway dashboard
- Monitor CPU/Memory usage
- Set up alerts

### Error Tracking
Consider adding:
- **Sentry** ([sentry.io](https://sentry.io/)) - Error tracking
- **LogRocket** - Session replay and monitoring

### Analytics
- **Google Analytics** - User tracking
- **Mixpanel** - Event tracking

---

## Cost Estimation

### Free Tier (Good for starting)
- MongoDB Atlas: Free (512MB storage)
- Railway: $5/month after free trial
- Netlify: Free (100GB bandwidth/month)
- Cloudinary: Free (25GB storage, 25GB bandwidth)

**Total**: ~$5/month to start

### Scaling Up
As your app grows:
- MongoDB Atlas: $9-57/month
- Railway/Render: $7-20/month
- Netlify: $19-99/month
- Cloudinary: $89/month

---

## Security Checklist

Before going live:

- [ ] Change JWT_SECRET to strong random string
- [ ] Use HTTPS for all connections
- [ ] Enable MongoDB IP whitelist (not 0.0.0.0/0)
- [ ] Set up rate limiting in backend
- [ ] Add input validation and sanitization
- [ ] Enable CORS only for your frontend domain
- [ ] Regular security updates (`npm audit fix`)
- [ ] Add password reset functionality
- [ ] Implement email verification
- [ ] Add 2FA for admin accounts

---

## Troubleshooting

### Issue: Backend not connecting to MongoDB
- Check connection string format
- Verify database user credentials
- Check network access settings in Atlas

### Issue: CORS errors
- Verify CLIENT_URL in backend matches frontend URL
- Check CORS configuration in server.js

### Issue: Images not uploading
- Verify Cloudinary credentials
- Check file size limits
- Ensure multer is configured correctly

### Issue: Build fails on Netlify
- Check build logs
- Verify all dependencies are in package.json
- Test build locally first

---

## Next Steps After Deployment

1. **Set up CI/CD**: Auto-deploy on git push
2. **Add monitoring**: Track errors and performance
3. **Implement caching**: Redis for better performance
4. **Add email service**: SendGrid or AWS SES for notifications
5. **Mobile app**: Deploy to App Store and Play Store
6. **Payment gateway**: Integrate payment processing
7. **Backups**: Set up automated database backups

---

## Support Resources

- Railway Docs: [docs.railway.app](https://docs.railway.app/)
- Netlify Docs: [docs.netlify.com](https://docs.netlify.com/)
- MongoDB Atlas Docs: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com/)

## License

MIT
