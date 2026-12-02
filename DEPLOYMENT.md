# Deployment Guide

This guide walks you through deploying the Dynamic Form Builder to production.

## Prerequisites

- GitHub account (for code hosting)
- MongoDB Atlas account (for database)
- Vercel/Netlify account (for frontend)
- Render/Railway/Heroku account (for backend)

## Step 1: Prepare Code for Deployment

### 1.1 Initialize Git Repository

```bash
cd dynamic-form-builder
git init
git add .
git commit -m "Initial commit: Dynamic Form Builder"
```

### 1.2 Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository named "dynamic-form-builder"
3. Push your code:

```bash
git remote add origin https://github.com/YOUR_USERNAME/dynamic-form-builder.git
git branch -M main
git push -u origin main
```

## Step 2: Setup MongoDB Atlas (Database)

### 2.1 Create Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free tier
3. Create a new cluster

### 2.2 Configure Database
1. Click "Connect" on your cluster
2. Add your IP address (or allow all: 0.0.0.0/0 for testing)
3. Create database user with username and password
4. Get connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/form-builder?retryWrites=true&w=majority
   ```

### 2.3 Test Connection
```bash
# Test locally first
# Update server/.env with connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/form-builder
```

## Step 3: Deploy Backend (API)

We'll use **Render** (free tier available).

### 3.1 Prepare Backend

Ensure `server/package.json` has:
```json
{
  "scripts": {
    "start": "node src/index.js"
  },
  "engines": {
    "node": ">=16.0.0"
  }
}
```

### 3.2 Deploy to Render

1. Go to https://render.com
2. Sign up and connect GitHub
3. Click "New +" → "Web Service"
4. Connect your repository
5. Configure:
   - **Name:** form-builder-api
   - **Root Directory:** server
   - **Environment:** Node
   - **Build Command:** npm install
   - **Start Command:** npm start
   - **Instance Type:** Free

6. Add Environment Variables:
   ```
   PORT=5000
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/form-builder
   CLIENT_URL=https://your-frontend-url.vercel.app
   ```

7. Click "Create Web Service"
8. Wait for deployment (5-10 minutes)
9. Note your API URL: `https://form-builder-api.onrender.com`

### Alternative: Deploy to Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add variables in "Variables" tab
6. Railway auto-deploys on git push

### Alternative: Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create form-builder-api

# Set environment variables
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set CLIENT_URL=https://...

# Deploy
cd server
git push heroku main
```

## Step 4: Deploy Frontend

We'll use **Vercel** (free tier available).

### 4.1 Prepare Frontend

Update `client/.env.production`:
```
VITE_API_URL=https://form-builder-api.onrender.com/api
```

### 4.2 Deploy to Vercel

1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "Add New" → "Project"
4. Import your repository
5. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** client
   - **Build Command:** npm run build
   - **Output Directory:** dist
   - **Install Command:** npm install

6. Add Environment Variables:
   ```
   VITE_API_URL=https://form-builder-api.onrender.com/api
   ```

7. Click "Deploy"
8. Wait 2-3 minutes
9. Your app will be live at: `https://form-builder.vercel.app`

### Alternative: Deploy to Netlify

1. Go to https://netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub and select repository
4. Configure:
   - **Base directory:** client
   - **Build command:** npm run build
   - **Publish directory:** client/dist
5. Add environment variables in "Site settings"
6. Deploy

### Alternative: Manual Build & Upload

```bash
cd client
npm run build
# Upload 'dist' folder to any static hosting
```

## Step 5: Update Backend CORS

After frontend deployment, update backend CORS:

```javascript
// server/src/index.js
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-actual-frontend-url.vercel.app'
  ],
  credentials: true,
}))
```

Commit and push changes - backend will auto-redeploy.

## Step 6: Test Production Deployment

### 6.1 Test Backend API
```bash
curl https://form-builder-api.onrender.com/api/forms
# Should return: []
```

### 6.2 Test Frontend
1. Visit your Vercel URL
2. Create a new form
3. Add fields
4. Publish form
5. Submit response via public URL
6. View responses
7. Export CSV

## Environment Variables Summary

### Backend (Render/Railway/Heroku)
```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/form-builder
CLIENT_URL=https://your-frontend.vercel.app
```

### Frontend (Vercel/Netlify)
```
VITE_API_URL=https://your-backend.onrender.com/api
```

## Continuous Deployment

Both Vercel and Render/Railway support automatic deployments:

1. **Push to GitHub** → Automatic deployment
2. **Pull Request** → Preview deployment
3. **Merge to main** → Production deployment

Enable this in platform settings.

## Custom Domain (Optional)

### Backend (Render)
1. Go to "Settings" → "Custom Domain"
2. Add your domain (e.g., api.yourdomain.com)
3. Update DNS records as instructed

### Frontend (Vercel)
1. Go to "Settings" → "Domains"
2. Add your domain (e.g., forms.yourdomain.com)
3. Update DNS records as instructed

## Monitoring & Logs

### Backend Logs (Render)
- Dashboard → Logs tab
- Real-time log streaming
- Search and filter capabilities

### Frontend Logs (Vercel)
- Dashboard → Deployments → View logs
- Function logs
- Build logs

## Performance Optimization

### 1. Enable Caching
```javascript
// server/src/index.js
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300')
  next()
})
```

### 2. Add Compression
```bash
cd server
npm install compression
```

```javascript
// server/src/index.js
import compression from 'compression'
app.use(compression())
```

### 3. Database Indexing
```javascript
// server/src/models/Form.js
formSchema.index({ uniqueUrl: 1 })
formSchema.index({ createdAt: -1 })
```

## Security Hardening

### 1. Rate Limiting
```bash
cd server
npm install express-rate-limit
```

```javascript
// server/src/index.js
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})

app.use('/api/', limiter)
```

### 2. Helmet for Security Headers
```bash
cd server
npm install helmet
```

```javascript
// server/src/index.js
import helmet from 'helmet'
app.use(helmet())
```

### 3. Input Sanitization
```bash
cd server
npm install express-mongo-sanitize
```

```javascript
// server/src/index.js
import mongoSanitize from 'express-mongo-sanitize'
app.use(mongoSanitize())
```

## Backup Strategy

### Automatic Backups (MongoDB Atlas)
1. Go to Atlas Dashboard
2. Click "Backup" tab
3. Enable continuous backups
4. Configure snapshot schedule

### Manual Backup
```bash
mongodump --uri="mongodb+srv://..." --out=./backup
```

## Rollback Strategy

### Frontend (Vercel)
1. Go to Deployments
2. Find previous working deployment
3. Click "..." → "Promote to Production"

### Backend (Render)
1. Go to "Deploys" tab
2. Find previous working deploy
3. Click "Redeploy"

## Cost Estimation

### Free Tier (Recommended for Testing)
- **MongoDB Atlas:** 512MB storage (free)
- **Render:** 750 hours/month (free)
- **Vercel:** Unlimited deployments (free)
- **Total:** $0/month

### Paid Tier (Production)
- **MongoDB Atlas:** $9/month (2GB storage)
- **Render:** $7/month (512MB RAM)
- **Vercel:** Free (or $20/month for Pro)
- **Total:** ~$16-36/month

## Troubleshooting

### "Network Error" in Frontend
- Check VITE_API_URL is correct
- Verify CORS settings in backend
- Check backend is running

### "Cannot connect to MongoDB"
- Verify MONGODB_URI is correct
- Check IP whitelist in Atlas
- Ensure user has correct permissions

### "502 Bad Gateway"
- Backend may be starting up (wait 1-2 min)
- Check backend logs for errors
- Verify environment variables

### Build Failed
- Check Node.js version compatibility
- Ensure all dependencies are in package.json
- Review build logs for specific error

## Health Checks

Add health check endpoint:

```javascript
// server/src/index.js
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})
```

## Support Resources

- **Render Docs:** https://render.com/docs
- **Vercel Docs:** https://vercel.com/docs
- **MongoDB Atlas Docs:** https://docs.atlas.mongodb.com/
- **Railway Docs:** https://docs.railway.app/

## Post-Deployment Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Database connected successfully
- [ ] Environment variables set correctly
- [ ] CORS configured properly
- [ ] Can create forms
- [ ] Can publish forms
- [ ] Public form URLs work
- [ ] Can submit responses
- [ ] Can view responses
- [ ] CSV export works
- [ ] Error handling works
- [ ] Mobile responsive
- [ ] SSL/HTTPS enabled
- [ ] Custom domain configured (optional)

---

Congratulations! Your Dynamic Form Builder is now live! 🎉

**Share your deployment:**
- Frontend: https://your-app.vercel.app
- Backend: https://your-api.onrender.com
- Repository: https://github.com/your-username/dynamic-form-builder
