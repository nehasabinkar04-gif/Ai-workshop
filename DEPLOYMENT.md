# Deployment Guide

This guide covers deploying the AI & Robotics Workshop Landing Page to production.

## Frontend Deployment (Vercel)

### Option 1: Manual Deployment

1. **Build the project**
   ```bash
   cd client
   npm run build
   ```

2. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Option 2: GitHub Integration

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Deploy workshop landing page"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Select your GitHub repository
   - Choose "client" as root directory
   - Add environment variables (if needed)
   - Deploy

3. **Configure Environment**
   - In Vercel Dashboard → Settings → Environment Variables
   - Add `VITE_API_URL=https://your-api-domain.com` (if using custom API)

## Backend Deployment (Render.com)

### Setup Render Service

1. **Push to GitHub** (if not already)

2. **Connect to Render**
   - Go to https://render.com
   - Click "New +"
   - Select "Web Service"
   - Connect your GitHub repository
   - Select the server directory

3. **Configure Settings**
   - Name: `kidrove-workshop-api`
   - Environment: `Node`
   - Build Command: `cd server && npm run build`
   - Start Command: `cd server && npm start`
   - Region: Choose closest to your users

4. **Add Environment Variables**
   - Click "Environment"
   - Add:
     ```
     PORT=5000
     MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kidrove-workshop
     NODE_ENV=production
     ```

5. **Deploy**
   - Click "Create Web Service"

## MongoDB Setup

### Option 1: MongoDB Atlas (Recommended)

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free tier

2. **Create Cluster**
   - Select "Build a Cluster"
   - Choose your cloud provider and region
   - Create M0 cluster (free)

3. **Create Database User**
   - Go to "Database Access"
   - Add new user
   - Generate password

4. **Get Connection String**
   - Go to "Clusters"
   - Click "Connect"
   - Copy connection string
   - Replace `<username>` and `<password>`

5. **Whitelist IP Address**
   - In "Network Access"
   - Add `0.0.0.0/0` (for development)
   - Or add specific IPs for production

### Option 2: Local MongoDB

1. **Install MongoDB**
   - Windows: Download from https://www.mongodb.com/try/download/community
   - Mac: `brew install mongodb-community`
   - Linux: Follow OS-specific instructions

2. **Start MongoDB Service**
   - Windows: `mongod`
   - Mac/Linux: `brew services start mongodb-community`

3. **Set Connection String**
   ```
   MONGODB_URI=mongodb://localhost:27017/kidrove-workshop
   ```

## Production Environment Variables

### Server (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/kidrove-workshop
NODE_ENV=production
```

### Frontend (if needed)
Create `.env.production` in client directory:
```env
VITE_API_URL=https://your-api-domain.com/api
```

## Domain Configuration

### Using Render + Vercel

1. **Get Backend URL**
   - From Render dashboard
   - Format: `https://your-app.onrender.com`

2. **Update Frontend**
   - In Vercel Settings
   - Add environment variable:
     ```
     VITE_API_URL=https://your-app.onrender.com/api
     ```

3. **Update Backend CORS**
   - Modify server/src/app.ts:
     ```typescript
     app.use(cors({
       origin: ['https://your-frontend.vercel.app'],
       credentials: true
     }))
     ```
   - Redeploy backend

4. **Configure Custom Domain** (Optional)
   - Vercel: Settings → Domains
   - Render: Settings → Custom Domain
   - Add DNS records to your domain provider

## CI/CD Pipeline

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Frontend
        run: |
          cd client
          npm install
          npm run build
          
      - name: Deploy Backend
        run: |
          cd server
          npm install
          npm run build
```

## Monitoring & Maintenance

### Server Health Checks

```bash
# Check API health
curl https://your-api-domain.com/api/health

# View recent enquiries (if you add admin endpoint)
curl https://your-api-domain.com/api/admin/enquiries \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Logs

- **Vercel**: Dashboard → Deployments → Logs
- **Render**: Dashboard → Logs

### Scaling

- **Frontend**: Vercel handles automatically
- **Backend**: On Render, upgrade plan for more resources

## Cost Estimates

- **Frontend (Vercel)**: Free
- **Backend (Render)**: Free tier or $7/month
- **MongoDB**: Free tier or $57/month
- **Domain**: $10-15/year

## Troubleshooting

### API Connection Issues

1. **Check CORS**
   - Ensure frontend URL is in backend CORS whitelist
   - Test with curl: `curl -X OPTIONS https://api.example.com/api/enquiry`

2. **Check Environment Variables**
   - Verify MongoDB URI
   - Verify API endpoint in frontend

3. **Check Logs**
   - Backend logs on Render
   - Frontend logs in browser console

### Database Issues

1. **Connection Timeout**
   - Check IP whitelist on MongoDB Atlas
   - Verify connection string

2. **Authentication Error**
   - Check username/password
   - Verify special characters are URL-encoded

### Build Failures

1. **Clear Build Cache**
   - Vercel: Deployments → Settings → Clear Cache
   - Render: Trigger new deployment

2. **Check Dependencies**
   - Ensure all packages are in package.json
   - Run `npm ci` instead of `npm install`

## Performance Optimization

1. **Frontend**
   - Enable caching in Vercel
   - Use image optimization
   - Minify CSS/JS (automatic with Vite)

2. **Backend**
   - Add database indexes
   - Use connection pooling
   - Implement caching

3. **Database**
   - Create indexes on frequently queried fields
   - Regular backups
   - Monitor storage usage

## Security Checklist

- [ ] Environment variables not committed to GitHub
- [ ] CORS properly configured
- [ ] Input validation on backend
- [ ] No hardcoded secrets
- [ ] HTTPS enabled
- [ ] Database credentials secured
- [ ] Regular security updates

## Next Steps

1. Set up monitoring and alerts
2. Create admin dashboard for enquiry management
3. Add email notifications
4. Implement payment gateway
5. Add user authentication
