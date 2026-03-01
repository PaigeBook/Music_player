# Cerulean Player - Deployment Guide

Complete guide for deploying Cerulean Player to production.

## 🌐 Deployment Architecture

```
┌─────────────────────┐
│   Users Browser     │
└──────────┬──────────┘
           │ HTTPS
┌──────────▼──────────────────┐
│  Vercel (Next.js App)       │
│  - Frontend                 │
│  - API Routes               │
│  - Static assets            │
└──────────┬──────────────────┘
           │ Connection Pooling
┌──────────▼──────────────────┐
│  Railway/Render             │
│  - PostgreSQL DB            │
│  - Backups                  │
└─────────────────────────────┘
```

## Option 1: Vercel + Railway (Recommended)

### Step 1: Prepare Your Code

1. **Initialize Git Repository** (if not already)
```bash
git init
git add .
git commit -m "Initial Cerulean Player commit"
```

2. **Create GitHub Repository**
   - Go to github.com
   - Create new repository
   - Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/cerulean-player.git
git branch -M main
git push -u origin main
```

### Step 2: Set Up Railway Database

1. **Create Railway Account**
   - Visit railway.app
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Provision PostgreSQL"
   - Name it "cerulean-player"

3. **Get Connection String**
   - Click on PostgreSQL plugin
   - Copy "PostgreSQL URI" from Variables tab
   - Save this for later

4. **Run Migrations**
   - Install Railway CLI: `npm install -g railway`
   - Connect to project: `railway link`
   - Run migrations:
```bash
railway run npx prisma migrate deploy
railway run npx prisma generate
```

### Step 3: Deploy to Vercel

1. **Create Vercel Account**
   - Visit vercel.com
   - Sign up with GitHub

2. **Import Project**
   - Click "New Project"
   - Import GitHub repository
   - Select your repository

3. **Configure Build Settings**
   - Framework: Next.js
   - Build command: `npm run build`
   - Output directory: `.next`
   - Install command: `npm install`

4. **Set Environment Variables**
   - Click "Environment Variables"
   - Add the following:

```
DATABASE_URL: <your-railway-postgres-uri>
JWT_SECRET: <generate-a-random-32-char-string>
NEXT_PUBLIC_API_URL: https://your-app.vercel.app
JAMENDO_API_KEY: <optional-your-key>
AWS_ACCESS_KEY_ID: <optional-your-key>
AWS_SECRET_ACCESS_KEY: <optional-your-secret>
AWS_REGION: us-east-1
AWS_S3_BUCKET: <optional-your-bucket>
```

5. **Generate JWT Secret**
```bash
# On your local computer
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
# Copy the output and paste in Vercel
```

6. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live!

### Step 4: Verify Deployment

1. **Test API Endpoints**
```bash
# Test signup
curl -X POST https://your-app.vercel.app/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test login
curl -X POST https://your-app.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

2. **Check Database Connection**
   - Visit your app and create an account
   - Verify user appears in Railway PostgreSQL

## Option 2: Render + Render PostgreSQL

### Step 1: Set Up Database

1. **Create Render Account**
   - Visit render.com
   - Sign up

2. **Create PostgreSQL Database**
   - Dashboard → New → PostgreSQL
   - Name: `cerulean-db`
   - Region: Choose closest to users
   - Database name: `cerulean_player`
   - Click "Create Database"

3. **Save Connection String**
   - Copy the "External Database URL"
   - Format: `postgresql://user:password@host:port/database`

### Step 2: Deploy Backend Service

1. **Create Web Service**
   - Dashboard → New → Web Service
   - Connect GitHub repository
   - Configuration:
     - Name: `cerulean-player-api`
     - Environment: Node
     - Build command: `npm install && npm run build`
     - Start command: `npm start`
     - Plan: Free or Starter

2. **Set Environment Variables**
   - Add the same variables as Vercel

3. **Deploy**
   - Click "Deploy"
   - Wait for completion
   - Copy service URL

### Step 3: Deploy Frontend

1. **Create Static Site**
   - Dashboard → New → Static Site
   - Connect GitHub repository
   - Configuration:
     - Build command: `npm install && npm run build`
     - Publish directory: `.next`

2. **Configure Environment**
   - Set `NEXT_PUBLIC_API_URL` to Render backend URL

3. **Deploy**

## Option 3: Docker + AWS/GCP

### Step 1: Create Docker Image

`Dockerfile`:
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci

# Copy source
COPY . .

# Build Next.js
RUN npm run build

# Production image
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy built app from builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma

# Expose port
EXPOSE 3000

# Start app
CMD ["npm", "start"]
```

`.dockerignore`:
```
node_modules
npm-debug.log
.next
.git
*.md
```

### Step 2: Build and Test Locally

```bash
# Build image
docker build -t cerulean-player:latest .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e JWT_SECRET="your-secret" \
  cerulean-player:latest

# Visit http://localhost:3000
```

### Step 3: Push to Docker Registry

```bash
# Docker Hub
docker tag cerulean-player:latest YOUR_USERNAME/cerulean-player:latest
docker push YOUR_USERNAME/cerulean-player:latest

# Or use AWS ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ID.dkr.ecr.us-east-1.amazonaws.com
docker tag cerulean-player:latest YOUR_ID.dkr.ecr.us-east-1.amazonaws.com/cerulean-player:latest
docker push YOUR_ID.dkr.ecr.us-east-1.amazonaws.com/cerulean-player:latest
```

### Step 4: Deploy to AWS ECS

1. **Create ECS Cluster**
   - AWS Console → ECS → Create Cluster
   - Name: `cerulean-player-cluster`

2. **Create Task Definition**
   - ECS → Task Definitions → Create new task definition
   - Container image: Your Docker image URL
   - Port mappings: 3000:3000
   - Environment variables: Database, JWT secret, etc.

3. **Create Service**
   - ECS → Clusters → Your cluster → Create service
   - Task definition: cerulean-player
   - Number of tasks: 1 (or more for HA)
   - Load balancer: Application Load Balancer

4. **View Your App**
   - ECS will provide public URL

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run linter
      run: npm run lint
    
    - name: Build
      run: npm run build
    
    - name: Deploy to Vercel
      uses: vercel/action@master
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
        vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}

    - name: Run migrations
      env:
        DATABASE_URL: ${{ secrets.DATABASE_URL }}
      run: npx prisma migrate deploy
```

## 📊 Monitoring & Maintenance

### Vercel Monitoring
- Analytics dashboard
- Real-time logs
- Error tracking
- Performance metrics

### Database Backups
- Railway: Automatic daily backups
- Render: Automatic backups included
- Manual backup: `pg_dump DATABASE_URL > backup.sql`

### Health Checks
```bash
# Check API health
curl https://your-app.vercel.app/api/auth/me

# Check database
npx prisma studio
```

## 🔐 Production Checklist

- [ ] Database URL set in production
- [ ] JWT_SECRET is long and random (32+ chars)
- [ ] NEXT_PUBLIC_API_URL points to your domain
- [ ] HTTPS enforced (Vercel does this automatically)
- [ ] Database backups enabled
- [ ] Error logging configured
- [ ] Rate limiting enabled
- [ ] CORS configured properly
- [ ] Environment variables don't contain secrets in code
- [ ] Database credentials never logged
- [ ] Staging environment for testing
- [ ] SSL certificates valid (auto-renewed)

## Performance Optimization

### Vercel
- Automatic edge caching
- Incremental Static Regeneration (ISR)
- Serverless functions
- Image optimization

### Next.js
- Enable SWR for data fetching
- Use dynamic imports for large components
- Compress images in public/
- Minify CSS/JavaScript

### Database
- Add indexes to frequently queried columns
- Use connection pooling
- Monitor slow queries

## Troubleshooting

### Deployment Issues

**Build fails with "Cannot find module"**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Environment variables not loading**
- Vercel: Redeploy after setting variables
- Railway: Restart the service
- Render: Variables take effect on next deploy

**Database connection timeout**
- Check DATABASE_URL is valid
- Ensure database is running
- Check firewall rules allow connection
- Verify user has proper permissions

**API endpoints return 404**
- Ensure API routes are in correct directory (`app/api/`)
- File names must match route structure
- Restart development server or redeploy

### Performance Issues

**Slow API responses**
- Check database query performance
- Add database indexes
- Enable caching headers
- Use pagination

**Large bundle size**
- Run `npm run build` and check `.next/static/chunks/`
- Use dynamic imports: `import dynamic from 'next/dynamic'`
- Remove unused dependencies

## Rollback Plan

If something goes wrong:

1. **Vercel Rollback**
   - Dashboard → Deployments
   - Find previous working deployment
   - Click three dots → Rollback to this

2. **Database Rollback**
```bash
# If migration failed
npx prisma migrate resolve --rolled-back <migration-name>
npx prisma migrate deploy
```

## Monitoring Services

Consider adding:

- **Sentry** for error tracking
- **DataDog** for performance monitoring
- **LogRocket** for session replay
- **Hotjar** for user analytics
- **Uptime Robot** for health checks

## Cost Estimation

- **Vercel**: Free tier includes production deployment
- **Railway PostgreSQL**: $7/month
- **Total**: ~$7/month for hobby project

---

Need help? Check the [README](./README.md) or open an issue on GitHub.
