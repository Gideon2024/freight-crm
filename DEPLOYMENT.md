# Deployment Guide for Freight CRM

This guide covers deploying your Freight CRM application to various hosting platforms.

## Prerequisites

1. Build the application:
   ```bash
   npm run build
   ```

2. Test the production build locally:
   ```bash
   npm start
   ```

## Deployment Options

### Option 1: Vercel (Recommended for Next.js)

**Note:** Vercel doesn't support SQLite. You'll need to switch to PostgreSQL.

#### Steps:

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Set up PostgreSQL Database:**
   - Use [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres) (built-in)
   - Or use [Supabase](https://supabase.com), [Neon](https://neon.tech), or [Railway](https://railway.app)

3. **Update Prisma Schema:**
   - Change `provider = "sqlite"` to `provider = "postgresql"` in `prisma/schema.prisma`
   - Update `DATABASE_URL` in Vercel environment variables

4. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "Import Project"
   - Select your repository
   - Vercel will auto-detect Next.js
   - Add environment variable: `DATABASE_URL` (your PostgreSQL connection string)
   - Click "Deploy"

5. **Run migrations:**
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

### Option 2: Railway (Supports SQLite)

1. **Install Railway CLI:**
   ```bash
   npm i -g @railway/cli
   ```

2. **Login:**
   ```bash
   railway login
   ```

3. **Initialize project:**
   ```bash
   railway init
   ```

4. **Add PostgreSQL (recommended) or keep SQLite:**
   - Railway supports both
   - For production, PostgreSQL is recommended

5. **Deploy:**
   ```bash
   railway up
   ```

6. **Set environment variables:**
   - Go to Railway dashboard
   - Add `DATABASE_URL` environment variable

### Option 3: Render

1. **Create account at [render.com](https://render.com)**

2. **Create new Web Service:**
   - Connect your GitHub repository
   - Build command: `npm install && npm run build`
   - Start command: `npm start`

3. **Add PostgreSQL Database:**
   - Create new PostgreSQL database
   - Copy connection string to `DATABASE_URL` environment variable

4. **Update Prisma schema** to use PostgreSQL

5. **Deploy**

### Option 4: DigitalOcean App Platform

1. **Create account at [digitalocean.com](https://digitalocean.com)**

2. **Create App:**
   - Connect GitHub repository
   - Select Next.js
   - Add PostgreSQL database

3. **Configure:**
   - Build command: `npm run build`
   - Run command: `npm start`
   - Add `DATABASE_URL` environment variable

### Option 5: Self-Hosted (VPS/Docker)

#### Using Docker:

1. **Create `Dockerfile`:**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Create `docker-compose.yml`:**
   ```yaml
   version: '3.8'
   services:
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         - DATABASE_URL=file:./prisma/dev.db
       volumes:
         - ./prisma:/app/prisma
   ```

3. **Build and run:**
   ```bash
   docker-compose up -d
   ```

## Environment Variables

Make sure to set these in your hosting platform:

- `DATABASE_URL` - Your database connection string
- `NODE_ENV` - Set to `production` for production builds

## Switching from SQLite to PostgreSQL

1. **Update `prisma/schema.prisma`:**
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. **Install PostgreSQL client:**
   ```bash
   npm install pg
   npm install -D @types/pg
   ```

3. **Update Prisma:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Seed database:**
   ```bash
   npm run db:seed
   ```

## PWA Installation

After deployment, users can install your app:

- **Desktop:** Look for install icon in browser address bar
- **Mobile:** "Add to Home Screen" option in browser menu
- **iOS Safari:** Share button → Add to Home Screen
- **Android Chrome:** Menu → Install App

## Post-Deployment Checklist

- [ ] Database migrations run successfully
- [ ] Environment variables configured
- [ ] SSL certificate active (HTTPS)
- [ ] PWA manifest accessible
- [ ] App icons display correctly
- [ ] Test all CRUD operations
- [ ] Verify search and filter functionality

## Troubleshooting

### Build Errors
- Ensure all dependencies are in `package.json`
- Check Node.js version (requires 18+)
- Verify TypeScript compilation

### Database Connection Issues
- Check `DATABASE_URL` format
- Verify database is accessible from hosting platform
- Check firewall/network settings

### PWA Not Working
- Ensure HTTPS is enabled (required for PWA)
- Check manifest.json is accessible
- Verify service worker is registered
- Check browser console for errors

## Support

For issues specific to:
- **Next.js:** [nextjs.org/docs](https://nextjs.org/docs)
- **Prisma:** [prisma.io/docs](https://prisma.io/docs)
- **Vercel:** [vercel.com/docs](https://vercel.com/docs)


